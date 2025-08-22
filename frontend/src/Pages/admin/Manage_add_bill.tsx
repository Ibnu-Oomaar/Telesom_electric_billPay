import { useFormik } from "formik";
import * as yup from "yup";
import "@/Styles/Pages/admin/manage_user&house&bills.scss";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { useParams } from "react-router-dom";
import { manageCreateBillsFn, resetManageCreateBills } from "@/redux/slice/admin/manage_create_bill.slice";
import { useEffect } from "react";
import { toast } from "sonner";
import { manageCreateBillForOwnerFn, resetManageCreateBillForOwner } from "@/redux/slice/admin/manage_create_bill_for_owner.slice";


function Manage_add_new_bill() {

  const { id } = useParams<{id: string}>();
  const dispatch = useDispatch<AppDispatch>();
  const createBill = useSelector((state: RootState) => state.manageCreateBillsSlice);
  const createBillForOwner = useSelector((state: RootState) => state.manageCreateBillForOwnerSlice);
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const token = loginState.data.token || registerState.data.token;

  const BillForm = useFormik({
        initialValues: {
          dueDate: "",
          amount: "",
          token: token
        },
        onSubmit(value) {
          const data = {
            ...value,
            amount: Number(value.amount)
          }
          dispatch(manageCreateBillsFn(data));
        },
        validationSchema: yup.object({
          dueDate: yup.date().required("Due date is required!"),
          amount: yup.string().matches(/^\d+$/, "Amount must be a valid digit").required("Amount is required!")
        })
      });

  const BillFormForUser = useFormik({
        initialValues: {
          houseId: id!,
          dueDate: "",
          amount: "",
          token: token
        },
        onSubmit(value) {
          const data = {
            ...value,
            amount: Number(value.amount)
        }
        dispatch(manageCreateBillForOwnerFn(data))
        },
        validationSchema: yup.object({
          dueDate: yup.date().required("Due date is required!"),
          amount: yup.string().matches(/^\d+$/, "Amount must be a valid digit").required("Amount is required!")
        })
      });

          useEffect(() => {
            if(createBill.data.isSuccess) {
                toast.success(createBill.data.Message);
                dispatch(resetManageCreateBills());
                BillForm.resetForm();
              }
      
              if(createBill.error) {
                toast.error(createBill.error);
              }
          }, [createBill])

          useEffect(() => {
            if(createBillForOwner.data.isSuccess) {
                toast.success(createBillForOwner.data.Message);
                dispatch(resetManageCreateBillForOwner());
                BillFormForUser.resetForm();
            }
    
            if(createBillForOwner.error) {
              toast.error(createBillForOwner.error);
            }
          }, [createBillForOwner])

  return (
    <div className="manage bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md">
      <div className="Img mb-4">
      <img src="/bill.jpg" alt="house" className="rounded-xl shadow" />

      {id ? 
      <form onSubmit={BillFormForUser.handleSubmit} className="absoluteFormBill shadow-lg bg-white dark:bg-gray-900">
        <h2>Create bill for owner house</h2>
        <small>You are about to create a bill for this owner&apos;s house. Confirm the billing
                <br />period and amount before proceeding.</small>
        <div>
          <Label>Amount</Label>
          <Input name="amount" value={BillFormForUser.values.amount} onChange={BillFormForUser.handleChange} placeholder="Enter amount"/>
          <p className="text-red-500 font-bold">{BillFormForUser.touched.amount && BillFormForUser.errors.amount}</p>
        </div>

        <div>
          <Label>Due date</Label>
          <input className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm" name="dueDate" type="date" value={BillFormForUser.values.dueDate} onChange={BillFormForUser.handleChange} placeholder="Enter due date"/>
          <p className="text-red-500 font-bold">{BillFormForUser.touched.dueDate && BillFormForUser.errors.dueDate}</p>
        </div>

        <div>
          <Label>House id</Label>
          <Input disabled defaultValue={id}/>
        </div>

        <Button type="submit" className="w-full">
          Add Bill
        </Button>
      </form>: 
      <form onSubmit={BillForm.handleSubmit} className="absoluteFormBill shadow-lg bg-white dark:bg-gray-900">
        <h2>Create bill for all houses</h2>
        <small>A new bill will be created for every house in the system. Make sure the
            <br /> billing period and details are correct before saving.</small>
        <div>
          <Label>Amount</Label>
          <Input name="amount" value={BillForm.values.amount} onChange={BillForm.handleChange} placeholder="Enter amount"/>
          <p className="text-red-500 font-bold">{BillForm.touched.amount && BillForm.errors.amount}</p>
        </div>

        <div>
          <Label>Due date</Label>
          <input className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm" name="dueDate" type="date" value={BillForm.values.dueDate} onChange={BillForm.handleChange} placeholder="Enter due date"/>
          <p className="text-red-500 font-bold">{BillForm.touched.dueDate && BillForm.errors.dueDate}</p>
        </div>

        <Button disabled={createBill.loading} type="submit" className="w-full">
          {createBill.loading ? "Creating...": "Add Bill"}
        </Button>
      </form>}
      </div>
    </div>
  );
}

export default Manage_add_new_bill;
