import { HouseAction, PrismaClient } from "@prisma/client";
import { Response } from "express";
import { ICreate_house_payload, IUpdate_house_payload } from "../../types/house.type";
import { authrequest } from "../../types/request";

const prisma = new PrismaClient();

export const addHouse = async (req: authrequest, res: Response) => {
    try {

        const data: ICreate_house_payload = req.body;
    
        const owner = await prisma.users.findUnique({
            where: {
                phone_number: data.phone_number
            }
        });

        if(!owner) {
            res.status(404).json({
                isSuccess: false,
                Message: "Owner not found!!"
            });

            return;
        }

        const meterNumber = await prisma.house.findUnique({
            where: {
                meterNumber: data.meterNumber
            }
        });

        if(meterNumber) {
            res.status(400).json({
                isSuccess: false,
                Message: "Meter number must be unique"
            });

            return;
        }

    
        await prisma.house.create({
            data: { 
                meterNumber: data.meterNumber,
                address: data.address,
                status: data.status,
                ownerId: owner?.id 
            }
        });

        await prisma.users.update({
            where: {
                id: owner.id
            },
            data: {
                haveHouse: true
            }
        });

        res.json({ 
            isSuccess: true,
            Message: "Successfully added a new house"
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};

export const getAllHouses = async (req: authrequest, res: Response) => {

    try {

        const { status }  = req.body;

        const page = req.query.page as string;
        const size = req.query.size as string;
        const skip = (+page - 1) * +size;

        const houses = await prisma.house.findMany({ 
            where: {
                status: status
            }, 
            skip: skip,
            take: +size
        });

        res.json({ 
            isSuccess: true,
            Message: "Successfuly list all houses",
            data: houses,
            page,
            size
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};


export const getOwnerHouse = async (req: authrequest, res: Response) => {

    try {

        const { status, id }: {status: HouseAction, id: string}  = req.body;

        const page = req.query.page as string;
        const size = req.query.size as string;
        const skip = (+page - 1) * +size;

        const ownerhouse = await prisma.house.findMany({
            where: {
                ownerId: id,
                status: status
            },
            skip: skip,
            take: +size
        });

        res.json({ 
            isSuccess: true,
            Message: "Successfuly list all houses",
            data: ownerhouse,
            page,
            size
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};

export const searchHouse = async (req: authrequest, res: Response) => {
    try {

        const { meterNumber } = req.body;

        const houses = await prisma.house.findFirst({ 
            where: {
                meterNumber: meterNumber
            }
        });

        if(!houses) {
            res.status(404).json({
                isSuccess: false,
                Message: "House not found!"
            });

            return;
        }

        const {ownerId, ...rest} = houses;
    
        res.json({ 
            isSuccess: true,
            Message: "Successfully list house search",
            data: [rest],
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};


export const updateHouse = async (req: authrequest, res: Response) => {
  try {

    const data: IUpdate_house_payload = req.body;

    const house = await prisma.house.findUnique({ 
        where: { 
            meterNumber: data.meterNumber
        } 
    });

    if (!house) {
        res.status(404).json({ 
            isSuccess: false,
            Message: "House not found!"
        });

        return;
    }

    await prisma.house.update({
      where: { 
        meterNumber: data.meterNumber
       },
        data: { 
            meterNumber: data.meterNumber,
            address: data.address,
            houseNumber: data.houseNumber,
            floors: data.floors,
            status: data.status,
            ownerId: data.ownerId 
        },
    });

    res.status(200).json({
        isSuccess: true,
        Message: "House detail updated successfully",
    });

  } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};

export const deleteHouse = async (req: authrequest, res: Response) => {
  try {

    const { id } = req.params;

    const house = await prisma.house.findUnique({ 
        where: { 
            id: id 
        } 
    });

    if (!house) {
        res.status(404).json({
            isSuccess: false,
            Message: "House not found!" 
        });

        return;
    }

    await prisma.house.delete({ 
        where: { 
            id: id 
        }
    });

    res.status(200).json({ 
        isSuccess: true,
        Message: "House deleted successfully!"
    });

  } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};
