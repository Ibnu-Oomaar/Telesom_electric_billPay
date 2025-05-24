import { COMPANY_NAME } from "@/constant"
import "../Styles/components/question.scss"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
  

function Question() {
  return (
    <div className="question" id="FAQs">

    <Accordion type="single" collapsible className="my-24 w-[80%]">
      <h2>Everything You Need to Know!</h2>
        <div className="font-bold text-[1.5rem]">
          General Questions:
        </div>
      <AccordionItem value="item-1">
        <AccordionTrigger>What is {COMPANY_NAME}?</AccordionTrigger>
        <AccordionContent>
        {COMPANY_NAME} is an online platform that allows you to pay your electricity bills quickly and securely
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-2">
        <AccordionTrigger>How does the website work?</AccordionTrigger>
        <AccordionContent>
        Simply enter your bill details, choose a payment method, and complete the transaction in just a few steps.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-3">
        <AccordionTrigger>Can I pay bills for any electricity company?</AccordionTrigger>
        <AccordionContent>
        Yes, we support payments for multiple electricity providers. Check our supported companies list.
        </AccordionContent>
      </AccordionItem>

      <div className="dash mt-8 text-lg font-bold text-[1.5rem]">
      Payment & Transactions:
      </div>

      <AccordionItem value="item-4">
        <AccordionTrigger>What payment methods are available?</AccordionTrigger>
        <AccordionContent>
        You can pay using credit/debit cards, digital wallets, or bank transfers.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-5">
        <AccordionTrigger>Can I pay bills for any electricity company?</AccordionTrigger>
        <AccordionContent>
        Yes, we support payments for multiple electricity providers. Check our supported companies list.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-6">
        <AccordionTrigger>How long does it take for my payment to be processed?</AccordionTrigger>
        <AccordionContent>
        Payments are confirmed instantly, but some transactions may take up to 24 hours to process.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-7">
        <AccordionTrigger>How can I check my bill status after payment?</AccordionTrigger>
        <AccordionContent>
        You can track your payment status through your dashboard or email notifications.
        </AccordionContent>
      </AccordionItem>

      <div className="dash mt-8 text-lg font-bold text-[1.5rem]">
      Security & Privacy:
      </div>

      <AccordionItem value="item-8">
        <AccordionTrigger>Is my payment information secure?</AccordionTrigger>
        <AccordionContent>
        Yes, we use advanced encryption technology to protect your data.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-9">
        <AccordionTrigger>Can I get a refund if I paid the wrong bill?</AccordionTrigger>
        <AccordionContent>
        You can track your payment status through your dashboard or email notifications.
        </AccordionContent>
      </AccordionItem>

      <div className="dash mt-8 text-lg font-bold text-[1.5rem]">
      User Accounts & Support:
      </div>

      <AccordionItem value="item-10">
        <AccordionTrigger>Do I need to create an account to use the website?</AccordionTrigger>
        <AccordionContent>
        Yes, you need to create an account to use our services. Without an account,
        <br /> you won’t be able to view your payment history, track your transactions,
        <br /> or save your billing details for faster payments.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-11">
        <AccordionTrigger>I forgot my password. How can I reset it?</AccordionTrigger>
        <AccordionContent>
        Click on "Forgot Password" on the login page and follow the instructions to reset it via your registered email
        </AccordionContent>
      </AccordionItem>

    </Accordion>
    </div>
    )
}

export default Question