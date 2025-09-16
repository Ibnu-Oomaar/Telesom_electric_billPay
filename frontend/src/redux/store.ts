import { configureStore } from '@reduxjs/toolkit'
import { registerSlice } from './slice/auth/register.slice'
import { loginSlice } from './slice/auth/login.slice'
import { updateProfileSlice } from './slice/profile.slice'
import { adminsSlice } from './slice/list_all_admins.slice'
import { update_role_Slice } from './slice/update_role.slice'
import { list_user_by_email_Slice } from './slice/list_user_by_email.slice'
import { create_comment_Slice } from './slice/create_comment.slice'
import { list_accepted_comment_Slice } from './slice/list_accepted_comment.slice'
import { get_all_awakening_slice } from './slice/list_all_awakening_message.slice'
import { create_awakening_slice } from './slice/create_awakening_message.slice'
import { forgot_password_slice } from './slice/forgot_password.slice'
import { verify_code_slice } from './slice/verify_code.slice'
import { reset_password_slice } from './slice/reset_password.slice'
import { get_all_my_bill_slice } from './slice/my_bills.slice'
import { pay_bill_by_stripeSlice } from './slice/pay_bill_by_stripe.slice'
import { get_my_credit_balance_slice } from './slice/get_my_credit_balance.slice'
import { get_my_zaad_balance_slice } from './slice/get_my_zaad_balance.slice'
import { get_my_edahan_balance_slice } from './slice/get_my_edahab_balance.slice'
import { transfer_by_zaad_slice } from './slice/transfer_by_zaad.slice'
import { transfer_by_edahab_slice } from './slice/transfer_by_edahab.slice'
import { list_user_by_phoneNumber_Slice } from './slice/list_user_by_phone_number.slice'
import { delete_comment_slice } from './slice/delete_comment.slice'
import { update_user_details_slice } from './slice/update_user_details.slice'
import { delete_user_slice } from './slice/delete_user.slice'
import { change_password_slice } from './slice/chnage_password.slice'
import { pay_bill_by_zaad_slice } from './slice/pay_bill_by_zaad.slice'
import { pay_bill_by_edahab_slice } from './slice/pay_bill_by_edahab.slice'
import { managelistAllUsersSlice } from './slice/admin/manage_list_users.slice'
import { manageDeleteUserSlice } from './slice/admin/manage_delete_user.slice'
import { manageSearchUserSlice } from './slice/admin/manage_search_user.slice'
import { managelistAllHousesSlice } from './slice/admin/manage_list_houses.slice'
import { manageDeleteHouseSlice } from './slice/admin/manage_delete_house.slice'
import { manageSearchHouseSlice } from './slice/admin/manage_search_house.slice'
import { manageOwnerHouseSlice } from './slice/admin/manage_list_owner_house.slice'
import { manageAddHouseSlice } from './slice/admin/manage_add_house.slice'
import { manageListAllBillsSlice } from './slice/admin/manage_list_bills.slice'
import { manageSearchBillsSlice } from './slice/admin/manage_search_bill.slice'
import { manageOwnerBillSlice } from './slice/admin/manage_list_owner_bill.slice'
import { manageCreateBillsSlice } from './slice/admin/manage_create_bill.slice'
import { manageCreateBillForOwnerSlice } from './slice/admin/manage_create_bill_for_owner.slice'
import { manageDeleteBillSlice } from './slice/admin/manage_delete_bill.slice'
import { statisticsSlice } from './slice/admin/manage_statistics.slice'
import { billStatisticsSlice } from './slice/admin/bill_statistics.slice'
import { paymentStatisticsSlice } from './slice/admin/payment_statistics'
import { latestRegistersSlice } from './slice/admin/latest_registers.slice'
import { latestBillsSlice } from './slice/admin/latest_bill.slice'
import { managePayBillByCashSlice } from './slice/admin/manage_pay_bill_by_cash.slice'
import { myAllStatisticsBillsSlice } from './slice/myAllStatisticsBills.slice'
import { billPDFSlice } from './slice/bill.pdf.slice'
import { list_comment_Slice } from './slice/admin/manage_list_comments.slice'
import { commentActionSlice } from './slice/admin/manage_action.comments.slice'
import { emailNotificationSlice } from './slice/emailNotification.slice'
import { phone_numberNotificationSlice } from './slice/phone_numberNotification.slice'
import { googleSlice } from './slice/auth/google_callback.slice'

export const store = configureStore({
  reducer: {
    registerSlice: registerSlice.reducer,
    loginSlice: loginSlice.reducer,
    googleSlice: googleSlice.reducer,
    change_password_slice: change_password_slice.reducer,
    delete_user_slice: delete_user_slice.reducer,
    updateProfileSlice: updateProfileSlice.reducer,
    adminsSlice: adminsSlice.reducer,
    update_role_Slice: update_role_Slice.reducer,
    update_user_details_slice: update_user_details_slice.reducer,
    list_user_by_email_Slice: list_user_by_email_Slice.reducer,
    list_user_by_phoneNumber_Slice: list_user_by_phoneNumber_Slice.reducer,
    create_comment_Slice: create_comment_Slice.reducer,
    delete_comment_slice: delete_comment_slice.reducer,
    list_accepted_comment_Slice: list_accepted_comment_Slice.reducer,
    get_all_awakening_slice: get_all_awakening_slice.reducer,
    create_awakening_slice: create_awakening_slice.reducer,
    forgot_password_slice: forgot_password_slice.reducer,
    verify_code_slice: verify_code_slice.reducer,
    reset_password_slice: reset_password_slice.reducer,
    pay_bill_by_stripeSlice: pay_bill_by_stripeSlice.reducer,
    pay_bill_by_zaad_slice: pay_bill_by_zaad_slice.reducer,
    pay_bill_by_edahab_slice: pay_bill_by_edahab_slice.reducer,
    get_all_my_bill_slice: get_all_my_bill_slice.reducer,
    get_my_credit_balance_slice: get_my_credit_balance_slice.reducer,
    get_my_zaad_balance_slice: get_my_zaad_balance_slice.reducer,
    get_my_edahan_balance_slice: get_my_edahan_balance_slice.reducer,
    transfer_by_zaad_slice: transfer_by_zaad_slice.reducer,
    transfer_by_edahab_slice: transfer_by_edahab_slice.reducer,
    managelistAllUsersSlice: managelistAllUsersSlice.reducer,
    manageDeleteUserSlice: manageDeleteUserSlice.reducer,
    manageSearchUserSlice: manageSearchUserSlice.reducer,
    managelistAllHousesSlice: managelistAllHousesSlice.reducer,
    manageDeleteHouseSlice: manageDeleteHouseSlice.reducer,
    manageSearchHouseSlice: manageSearchHouseSlice.reducer,
    manageOwnerHouseSlice: manageOwnerHouseSlice.reducer,
    manageAddHouseSlice: manageAddHouseSlice.reducer,
    manageListAllBillsSlice: manageListAllBillsSlice.reducer,
    manageSearchBillsSlice: manageSearchBillsSlice.reducer,
    manageOwnerBillSlice: manageOwnerBillSlice.reducer,
    manageCreateBillsSlice: manageCreateBillsSlice.reducer,
    manageCreateBillForOwnerSlice: manageCreateBillForOwnerSlice.reducer,
    manageDeleteBillSlice: manageDeleteBillSlice.reducer,
    statisticsSlice: statisticsSlice.reducer,
    paymentStatisticsSlice: paymentStatisticsSlice.reducer,
    billStatisticsSlice: billStatisticsSlice.reducer,
    latestRegistersSlice: latestRegistersSlice.reducer,
    latestBillsSlice: latestBillsSlice.reducer,
    managePayBillByCashSlice: managePayBillByCashSlice.reducer,
    myAllStatisticsBillsSlice: myAllStatisticsBillsSlice.reducer,
    billPDFSlice: billPDFSlice.reducer,
    list_comment_Slice: list_comment_Slice.reducer,
    commentActionSlice: commentActionSlice.reducer,
    emailNotificationSlice: emailNotificationSlice.reducer,
    phone_numberNotificationSlice: phone_numberNotificationSlice.reducer,
  },
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch