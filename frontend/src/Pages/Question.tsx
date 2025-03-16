import { COMPANY_NAME } from "@/constant"
import "../Styles/Pages/question.scss"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
  

function Question() {
  return (
    <div className="question" id="FAQs">
        <Accordion type="single" collapsible className="w-[80%]">

        General Questions:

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

      <div className="dash mt-8 text-lg">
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
        <AccordionTrigger>Can I pay bills for any electricity company?</AccordionTrigger>
        <AccordionContent>
        Yes, we support payments for multiple electricity providers. Check our supported companies list.
        </AccordionContent>
      </AccordionItem>

    </Accordion>
    </div>
    )
}

export default Question