// Copyright (c) 2025, Omar Al_Sharif and contributors
// For license information, please see license.txt


frappe.ui.form.on('Card Category', {
    validate(frm) {
        if (!frm.doc.category_name) {
            frappe.msgprint("⚠ اسم الفئة مطلوب.");
            frappe.validated = false;
        }
        if (!frm.doc.parent_network) {
            frappe.msgprint("⚠ يجب اختيار الشبكة التابعة للفئة.");
            frappe.validated = false;
        }
        if (!frm.doc.card_value) {
            frappe.msgprint("⚠ يجب اختيار قيمة البطاقة للفئة.");
            frappe.validated = false;
        }
        if (frm.doc.card_value <= 0) {
            frappe.msgprint("⚠ قيمة البطاقة يجب أن تكون أكبر من صفر.");
            frappe.validated = false;
        }


        if (frm.doc.parent_network) {
            frappe.db.exists('Network', frm.doc.parent_network).then(exists => {
                if (!exists) {
                    frappe.msgprint(`⚠ الشبكة '${frm.doc.parent_network}' غير موجودة.`);
                    frappe.validated = false;
                }
            });
        }
    }
});
