import { DataTableDemo } from "@/components/ui/date_table"
import "@/Styles/Pages/admin/manage_users.scss"

function Manage_users() {
  return (
    <div className="manage_users bg-white dark:bg-gray-900">
      <DataTableDemo />
    </div>
  )
}

export default Manage_users