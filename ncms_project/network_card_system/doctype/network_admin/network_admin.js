// Copyright (c) 2025, Omar Al_Sharif and contributors
// For license information, please see license.txt

frappe.ui.form.on('Network Admin', {
    validate(frm) {

    //-----------------------------------لتاكيد الحفظ---------------------------------
        if (!frm.doc.__confirmed) {
            frappe.validated = false;  // يمنع الحفظ مؤقتًا

            frappe.confirm(
                'هل أنت متأكد أنك تريد حفظ هذا المسؤول ؟',
                function () {
                    // إذا وافق المستخدم
                    frm.doc.__confirmed = true;

                    frm.save().then(() => {
                        if (!frm.doc.__unsaved) {
                            frappe.show_alert({
                                message: '✅ تم تعيين مسؤول الشبكة بنجاح',
                                indicator: 'green'
                            });
                        }
                        frm.doc.__confirmed = false; // إعادة التهيئة للمرات القادمة
                    }).catch(() => {
                        frm.doc.__confirmed = false;
                    });
                },
                function () {
                    frappe.msgprint('تم إلغاء الحفظ');
                    frm.doc.__confirmed = false;
                }
            );
        } else {
            frm.doc.__confirmed = false;
        }



        //------------------التحققات--------------------------

        if (!frm.doc.admin_name) {
            frappe.msgprint("⚠ اسم المسؤول مطلوب.");
            frappe.validated = false;
        }
        if (!frm.doc.email) {
            frappe.msgprint("⚠ البريد الإلكتروني للمسؤول مطلوب.");
            frappe.validated = false;
        }
        if (!frm.doc.parent_network) {
            frappe.msgprint("⚠ يجب اختيار الشبكة التابعة للمسؤول.");
            frappe.validated = false;
        }
        if (!frm.doc.user) {
            frappe.msgprint("⚠ يجب اختيار حساب المستخدم التابعة للمسؤول.");
            frappe.validated = false;
        }

        // التحقق من وجود الشبكة فعليًا في DB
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
