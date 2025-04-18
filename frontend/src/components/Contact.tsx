import { Input } from "@/components/ui/input"
import "../Styles/components/contact.scss"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useState } from "react";
import { toast } from "sonner";
import Spinner from "@/components/Spinner";

function Contact() {

    const [loading, setLoading] = useState(false);
    const onSubmit = async (event: any) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    setLoading(true);
    formData.append("access_key", "3a790ea3-f586-4f36-a5c7-d4c21e945ac6");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      event.target.reset();
      setLoading(false);
      toast.success("Successfully sent your message.")
    } else {
      setLoading(false);
      toast.error(data.message);
    }
  };

  
  return (
    <div className="contact_page" id="contact">
      <h2 className="h2">Contact Us</h2>
        <div className="contact">
            <div className="tell">
            <div className="your_question">
            <h2>Get In Touch</h2>
            <p>Feel free to drop us a message below!</p>
            <form onSubmit={onSubmit}>
            <div className="input_box">
                <div className="input">
                <Input className="text-black" type="text" name="name" placeholder="Full name" required />
                <Input className="text-black" type="email" name="email" placeholder="Email address" required />
                </div>
                <Textarea className="h-[100px] bg-[#f4f4f4] text-black" name="message" placeholder="Type your message here" required />
                <Button disabled={loading} type="submit">{loading ? <Spinner />: "SEND"}</Button>
            </div>
            </form>
            </div>
            </div>
        <div className="us">
            <div className="image">
              <img src="/test.jpeg" />
            </div>
        </div>
        </div>
    </div>
  )
}

export default Contact