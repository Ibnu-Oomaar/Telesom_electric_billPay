import { useFormik } from "formik";
import * as yup from "yup";
import "@/Styles/Pages/admin/manage_user&house&bills.scss";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { useEffect } from "react";
import { toast } from "sonner";
import { manageAddHouseFn, resetManageAddHouse } from "@/redux/slice/admin/manage_add_house.slice";


function Manage_add_new_house() {

  const dispatch = useDispatch<AppDispatch>();
  const houseState = useSelector((state: RootState) => state.manageAddHouseSlice);
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const token = loginState.data.token || registerState.data.token;

  const formik = useFormik({
    initialValues: {
      phone_number: "",
      meterNumber: "",
      houseNumber: "",
      floors: "",
      status: "",
      address: "",
      token: token
    },
    onSubmit: (values) => {
      const data = {
        ...values,
        floors: parseInt(values.floors) || 0
      }
      dispatch(manageAddHouseFn(data))
    },
    validationSchema: yup.object({
      phone_number: yup.string().matches(/^\d{10}$/, "Phone number must be a valid digit & 10 characters").required("Phone number is required"),
      meterNumber: yup.string().length(8, "Mater number must be 8 charecters").required("Meter number is required"),
      houseNumber: yup.string().matches(/^\d+$/, "House number must be a valid digit").length(10, "House number must be 10 charecters"),
      floors: yup.string().matches(/^\d+$/, "Floors must be a valid digit").min(1, "Floors must be at least 1"),
      status: yup.string().required("Status is required"),
      address: yup.string().required("Address is required"),
    })
  });

  useEffect(() => {
    if(houseState.data.isSuccess) {
      toast.success(houseState.data.Message);
      formik.resetForm();
      dispatch(resetManageAddHouse());
    }
    if(houseState.error) {
      toast.error(houseState.error)
    }
  }, [houseState])

  return (
    <div className="manage bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md">
      <div className="Img mb-4">
      <img src="/house.jpg" alt="house" className="rounded-xl shadow" />

      <form onSubmit={formik.handleSubmit} className="absoluteForm shadow-lg bg-white dark:bg-gray-900">
        <div>
          <Label>Phone number</Label>
          <Input name="phone_number" value={formik.values.phone_number} onChange={formik.handleChange} placeholder="Enter phone number"/>
          <p className="text-red-500 font-bold">{formik.touched.phone_number && formik.errors.phone_number}</p>
        </div>

        <div>
          <Label>Meter number</Label>
          <Input name="meterNumber" value={formik.values.meterNumber} onChange={formik.handleChange} placeholder="Enter meter number"/>
          <p className="text-red-500 font-bold">{formik.touched.meterNumber && formik.errors.meterNumber}</p>
        </div>

        <div>
          <Label>House number</Label>
          <Input name="houseNumber" value={formik.values.houseNumber} onChange={formik.handleChange} placeholder="Enter number of floors (optional)"/>
          <p className="text-red-500 font-bold">{formik.touched.houseNumber && formik.errors.houseNumber}</p>
        </div>

        <div>
          <Label>Floors</Label>
          <Input type="number" name="floors" value={formik.values.floors} onChange={formik.handleChange} placeholder="Enter number of floors (optional)"/>
          <p className="text-red-500 font-bold">{formik.touched.floors && formik.errors.floors}</p>
        </div>

        <div>
          <Label>Status</Label>
          <Select value={formik.values.status} onValueChange={(val) => formik.setFieldValue("status", val)}>
            <SelectTrigger className="border-2">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
              <SelectItem value="UnderMaintenance">UnderMaintenance</SelectItem>
              <SelectItem value="Archived">Archived</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-red-500 font-bold">{formik.touched.status && formik.errors.status}</p>
        </div>

        <div>
          <Label>Address</Label>
          <Input name="address" value={formik.values.address} onChange={formik.handleChange} placeholder="Enter address"/>
          <p className="text-red-500 font-bold">{formik.touched.address && formik.errors.address}</p>
        </div>

        <Button type="submit" className="w-full">
          Add House
        </Button>
      </form>
      </div>
    </div>
  );
}

export default Manage_add_new_house;
