// Copyright (c) 2025, Omar Al_Sharif and contributors
// For license information, please see license.txt

frappe.ui.form.on('Internet Card', {
    validate(frm) {

        // التحقق من الحقول الفارغة


        if (!frm.doc.card_number) {
            frappe.msgprint("⚠ رقم البطاقة مطلوب.");
            frappe.validated = false;
        }
        if (!frm.doc.pin_code) {
            frappe.msgprint("⚠ الرقم السري للبطاقة مطلوب.");
            frappe.validated = false;
        }
        if (!frm.doc.parent_network) {
            frappe.msgprint("⚠ يجب اختيار الشبكة التابعة للبطاقة.");
            frappe.validated = false;
        }
        if (!frm.doc.card_category) {
            frappe.msgprint("⚠ يجب اختيار فئة البطاقة.");
            frappe.validated = false;
        }

        // التحقق من وجود الشبكة والفئة فعليًا


        if (frm.doc.parent_network) {
            frappe.db.exists('Network', frm.doc.parent_network).then(exists => {
                if (!exists) {
                    frappe.msgprint(`⚠ الشبكة '${frm.doc.parent_network}' غير موجودة.`);
                    frappe.validated = false;
                }
            });
        }

        if (frm.doc.card_category) {
            frappe.db.exists('Card Category', frm.doc.card_category).then(exists => {
                if (!exists) {
                    frappe.msgprint(`⚠ الفئة '${frm.doc.card_category}' غير موجودة.`);
                    frappe.validated = false;
                }
            });
        }
    }
});

