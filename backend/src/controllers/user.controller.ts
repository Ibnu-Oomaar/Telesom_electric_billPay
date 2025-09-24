import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import { IChange_password_pyload, ILogin_user_pyload, IRegister_user_pyload, IUpdate_user_details_pyload, Role } from "../types/user.type";
import argon2 from "argon2"
import { authrequest } from "../types/request";
import { generate_access_token, generate_refresh_token } from "../helpers/jwt";
import jwt from "jsonwebtoken"
import Stripe from "stripe";
import { OAuth2Client } from "google-auth-library";
const prisma = new PrismaClient();
const refresh_key = process.env.JWT_REFRESH_SECRET_KEY as string;
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const client = new OAuth2Client({
  clientId: process.env.GOOGLE_CLIENT_ID!,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  redirectUri: "http://localhost:5000/api/auth/google/callback",
});


export const register_user = async (req: Request, res: Response) => {
    try {
        
        const data: IRegister_user_pyload = req.body;
        
        if(data.password !== data.confirm_password) {
            res.status(400).json({
                isSuccess: false,
                Message: "Password and confirm_password must have be mutch"
            });

            return;
        }

        const email = await prisma.users.findUnique({
            where: {
                email: data.email.toLowerCase()
            }
        });

        const phone_number = await prisma.users.findUnique({
            where: {
                phone_number: data.phone_number
            }
        });

        if(email && phone_number) {
            res.status(400).json({
                isSuccess: false,
                Message: "User with this email and phone_number already exist!"
            });
            
            return;
        }
        
        if(email) {
            res.status(400).json({
                isSuccess: false,
                Message: "User with this email already exist!"
            });

            return;
        }

        if(phone_number) {
            res.status(400).json({
                isSuccess: false,
                Message: "User with this phone_number already exist!"
            });

            return;
        }

        const hashed_password = await argon2.hash(data.password);

        const user = await prisma.users.create({
            data: {
                first_name: data.first_name,
                last_name: data.last_name,
                state: data.state,
                phone_number: data.phone_number,
                email: data.email.toLowerCase(),
                password: hashed_password,
                profile: data.profile
            }
        });

        await prisma.balance.create({
            data: {
                user_id: user.id,
                credit_balance: 0,
                zaad_balance: 0,
                edahab_balance: 0
            }
        });

        await prisma.settings.create({
            data: {
                user_id: user.id
            }
        });

        const stripeCustomer = await stripe.customers.create({
            email: data.email,
            name: `${data.first_name} ${data.last_name}`,
            phone: data.phone_number,
        });

        await prisma.users.update({
            where: { 
                id: user.id 
            },
            data: { 
                stripeCustomerId: stripeCustomer.id 
            }
        });

        const access_token = generate_access_token(user.id);
        const refresh_token = generate_refresh_token(user.id);

        res.cookie("refreshToken", refresh_token, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 
         });

        const {password, ...rest} = user;

        res.status(201).json({
            isSuccess: true,
            Message: "User register successfully",
            user: rest,
            token: access_token
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}

export const login_user = async (req: Request, res: Response) => {
    try {

        const data: ILogin_user_pyload = req.body;

        const find_user = await prisma.users.findUnique({
            where: {
                email: data.email.toLowerCase()
            },
            include: {
                balance: {
                    select: {
                        credit_balance: true,
                        zaad_balance: true,
                        edahab_balance: true
                    }
                }
            }
        });

        if(!find_user) {
            res.status(400).json({
                isSuccess: false,
                Message: "Incorrect email or password"
            });

            return;
        }

        const check_password = await argon2.verify(find_user.password, data.password);

        if(!check_password) {
            res.status(400).json({
                isSuccess: false,
                Message: "Incorrect email or password"
            });

            return;
        }

        const {password, created_At, ...rest} = find_user;
        const token = generate_access_token(find_user.id);
        const refresh_token = generate_refresh_token(find_user.id);

        res.cookie("refreshToken", refresh_token, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 
         });

        res.status(200).json({
            isSuccess: true,
            Message: "User login successfully",
            user: rest,
            token: token
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}

export const googleCallBack = async (req: Request, res: Response) => {
  try {
    
    const { credential } = req.body;

    if (!credential) {
        res.status(400).json({
        isSuccess: false,
        Message: "Missing credential",
      });

      return;
    }

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload) {
        res.status(400).json({ 
            isSuccess: false, 
            Message: "Google login failed" 
        });

        return;
    }

    const email = payload.email!;
    const name = payload.name || "";
    const picture = payload.picture || "";

    let user = await prisma.users.findUnique({
        where: { 
            email: email.toLowerCase() 
        },
    });

    if (!user) {
       await prisma.users.create({
        data: {
          email: email.toLowerCase(),
          first_name: name.split(" ")[0],
          last_name: name.split(" ")[1] || "",
          profile: picture,
          password: "",
          phone_number: "",
          state: "",
        },
      });

      return;
    }

    const access_token = generate_access_token(user.id);
    const refresh_token = generate_refresh_token(user.id);
    const {password, ...rest} = user;

    res.cookie("refreshToken", refresh_token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      isSuccess: true,
      Message: "User login successfully",
      user: rest,
      token: access_token,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      isSuccess: false,
      Message: "Opps! Something went wrong with the server!",
    });
  }
};

export const refreshToken =  async(req: Request, res: Response) => {
    try {
        
    const token = req.cookies.refreshToken;
    
    if (!token) {
        res.status(401).json({
            isSuccess: false,
            Message: "Validation error (no refresh token)"
        });

        return;
    };

   const result =  jwt.verify(token, refresh_key) as {user_id: string};

   if (!result) {
        res.status(403).json({
            isSuccess: false,
            Message: "Refresh token expired, you must login"
        });

        return;
    };

    const user_id = result.user_id;
    const new_access_token = generate_access_token(user_id);
    res.json({ accessToken: new_access_token });

    } catch (error) {
        console.log(error);
        res.status(403).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!",
        });
    }
};

export const logout = (req: Request, res: Response) => {

  try {

    res.clearCookie("refreshToken", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
    });

    res.json({ 
        isSuccess: true,
        Message: "User logout successfully"
    });
    
  } catch (error) {
    console.log(error)
    res.status(500).json({
        isSuccess: false,
        Message: "Opps! Something went wrong with the server!"
    });
  }
};


export const changePassword = async (req: authrequest, res: Response) => {
    try {

        const data: IChange_password_pyload = req.body;

        const user = await prisma.users.findFirst({
            where: {
                id: req.user_id
            }
        });

        if(!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found"
            });

            return;
        }

        const verify = await argon2.verify(user.password, data.CurrentPassword)

        if(!verify) {
            res.status(400).json({
                isSuccess: false,
                Message: "Incorrect password"
            });

            return;
        }

        const hashed = await argon2.hash(data.NewPassword)

        await prisma.users.update({
            where: {
                id: req.user_id
            },
            data: {
                password: hashed
            }
        });
        
        res.status(201).json({
            isSuccess: true,
            Message: "Sucessfully change your password"
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}

export const deleteUser = async (req: authrequest, res: Response) => {
    try {

        await prisma.users.delete({
            where: {
                id: req.user_id
            }
        });

        res.status(200).json({
            isSuccess: true,
            Message: "User delete successfully."
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}

export const update_user_details = async (req: authrequest, res: Response) => {
    try {

        const data: IUpdate_user_details_pyload = req.body;
        
        const email = await prisma.users.findUnique({
            where: {
                email: data.email.toLowerCase(),
                NOT: {
                    id: req.user_id
                }
            }
        });

        const phone_number = await prisma.users.findUnique({
            where: {
                phone_number: data.phone_number,
                NOT: {
                    id: req.user_id
                }
            }
        });

        if(email && phone_number) {
            res.status(400).json({
                isSuccess: false,
                Message: "User with this email and phone_number already exist!"
            });
            
            return;
        }
        
        if(email) {
            res.status(400).json({
                isSuccess: false,
                Message: "User with this email already exist!"
            });

            return;
        }

        if(phone_number) {
            res.status(400).json({
                isSuccess: false,
                Message: "User with this phone_number already exist!"
            });

            return;
        }

        const update = await prisma.users.update({
            where: {
                id: req.user_id
            },
            data: {
                first_name: data.first_name,
                last_name: data.last_name,
                state: data.state,
                phone_number: data.phone_number,
                email: data.email,
                bio: data.bio
            }
        });

        res.status(201).json({
            isSuccess: true,
            Message: "Your detail update successfully",
            user: update
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
} 

export const get_user_by_email = async (req: authrequest, res: Response) => {
    try {

        const email = req.body.email;

        if(!email) {
            res.status(400).json({
                isSuceess: false,
                Message: "email is required!"
            });

            return;
        }

        const user = await prisma.users.findUnique({
            where: {
                email: email.toLowerCase()
            }
        });

        if(!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found!"
            });

            return;
        }

        const {password, ...rest} = user;
        
        res.status(200).json({
            isSuccess: true,
            Message: "User recieved successfully",
            user: rest
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}

export const whoami = async (req: authrequest, res: Response) => {
    try {

        res.status(200).json({
            isSuccess: true,
            Message: "Success",
            user_id: req.user_id
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}

export const update_role = async (req: authrequest, res: Response) => {
    try {

        const data: Role = req.body

        const user = await prisma.users.findUnique({
            where: {
                email: data.email.toLowerCase()
            }
        });

        if(!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found!"
            });

            return;
        }

        await prisma.users.update({
            where: {
                email: data.email.toLowerCase()
            },
            data: {
                role: data.role
            }
        });

        res.status(201).json({
            isSuccess: true,
            Message: "Role updated successfully"
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}

export const get_all_users_with_admin_role = async (req: Request, res: Response) => {
    try {

        const ADMINS = await prisma.users.findMany({
            where: {
                role: "ADMIN"
            },
            orderBy: {
                created_At: "desc"
            },
        });

        const rest = ADMINS.map(({password, ...rest}) => rest);

        res.status(200).json({
            isSuccess: true,
            Message: "ADMINS",
            ADMINS: rest
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}