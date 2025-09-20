// Copyright (c) 2025, Omar Al_Sharif and contributors
// For license information, please see license.txt

frappe.ui.form.on('Purchase Transaction', {
    
 
    
    validate(frm) {



                // تحقق من أن المسؤول الرئيسي موجود
        if (!frm.doc.customer_name) {
            frappe.msgprint("⚠ يجب اختيار العميل  ."); // رسالة تظهر للمستخدم
            frappe.validated = false;  // يمنع الحفظ
        }

        

        // تحقق من أن الاسم الشبكة موجود
        if (!frm.doc.payment_method) {
            frappe.msgprint("⚠ يجب إدخال طرق الدفع ."); 
            frappe.validated = false;
        }
    }
})