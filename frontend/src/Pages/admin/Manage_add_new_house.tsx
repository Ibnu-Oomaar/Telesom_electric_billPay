import { useFormik } from "formik";
import * as yup from "yup";
import "@/Styles/Pages/admin/manage_user&house.scss";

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

export interface ICreate_house_payload {
  phone_number: string;
  meterNumber: string;
  houseNumber?: string;
  floors?: string;
  status: string;
  address: string;
}

function Manage_add_new_house() {
  const formik = useFormik<ICreate_house_payload>({
    initialValues: {
      phone_number: "",
      meterNumber: "",
      houseNumber: "",
      floors: "",
      status: "",
      address: "",
    },
    onSubmit: (values) => {
      console.log("House Data:", values);
    },
    validationSchema:    yup.object({
      phone_number: yup.string().required("Phone number is required"),
      meterNumber: yup.string().required("Meter number is required"),
      houseNumber: yup.string(),
      floors: yup.number().min(1, "Floors must be at least 1"),
      status: yup.string().required("Status is required"),
      address: yup.string().required("Address is required"),
    })
  });

  return (
    <div className="manage bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md">
      <div className="houseImg mb-4">
      <img src="/house.jpg" alt="house" className="rounded-xl shadow" />

      <form onSubmit={formik.handleSubmit} className="absoluteForm">
        <div>
          <Label>Phone number</Label>
          <Input
            name="phone_number"
            value={formik.values.phone_number}
            onChange={formik.handleChange}
            placeholder="Enter phone number"
          />
          {formik.errors.phone_number && (
            <p className="error-text">{formik.errors.phone_number}</p>
          )}
        </div>

        <div>
          <Label>Meter number</Label>
          <Input
            name="meterNumber"
            value={formik.values.meterNumber}
            onChange={formik.handleChange}
            placeholder="Enter meter number"
          />
          {formik.errors.meterNumber && (
            <p className="error-text">{formik.errors.meterNumber}</p>
          )}
        </div>

        <div>
          <Label>House number</Label>
          <Input
            name="houseNumber"
            value={formik.values.houseNumber}
            onChange={formik.handleChange}
            placeholder="Optional"
          />
        </div>

        <div>
          <Label>Floors</Label>
          <Input
            type="number"
            name="floors"
            value={formik.values.floors}
            onChange={formik.handleChange}
            placeholder="Enter number of floors"
          />
          {formik.errors.floors && (
            <p className="error-text">{formik.errors.floors}</p>
          )}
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
        </div>

        <div>
          <Label>Address</Label>
          <Input
            name="address"
            value={formik.values.address}
            onChange={formik.handleChange}
            placeholder="Enter address"
          />
          {formik.errors.address && (
            <p className="error-text">{formik.errors.address}</p>
          )}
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
