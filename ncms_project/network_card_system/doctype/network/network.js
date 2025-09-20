// Copyright (c) 2025, Omar Al_Sharif and contributors
// For license information, please see license.txt

frappe.ui.form.on('Network', {
    validate(frm) {



            //------------------اظهار رسالة للتأكيد------------------
            if (frm.doc.status && !frm.doc.__confirmed) {
            frappe.validated = false;  // يمنع الحفظ مؤقتًا

            frappe.confirm(
                'هل أنت متأكد أنك تريد حفظ الشبكة؟',
                function () {
                    // المؤكد
                    frm.doc.__confirmed = true;

                    // حفظ النموذج مباشرة والتحقق من النجاح
                    frm.save().then(() => {
                        // التحقق إذا لم يحدث خطأ أثناء الحفظ
                        if (!frm.doc.__unsaved) {
                            frappe.show_alert({
                                message: '✅ تم حفظ الشبكة بنجاح',
                                indicator: 'green'
                            });
                        }
                        frm.doc.__confirmed = false; // إعادة التعيين للمرات القادمة
                    }).catch(() => {
                        // إذا حدث خطأ أثناء الحفظ (مثل تكرار الكود)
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



        // تحقق من أن المسؤول الرئيسي موجود
        if (!frm.doc.main_network_admin) {
            frappe.msgprint("⚠ يجب اختيار المسؤول الرئيسي للشبكة."); // رسالة تظهر للمستخدم
            frappe.validated = false;  // يمنع الحفظ
        }

        

        // تحقق من أن الاسم الشبكة موجود
        if (!frm.doc.network_name) {
            frappe.msgprint("⚠ يجب إدخال اسم الشبكة."); 
            frappe.validated = false;
        }



    }
});
