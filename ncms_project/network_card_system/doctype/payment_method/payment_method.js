// Copyright (c) 2025, Omar Al_Sharif and contributors
// For license information, please see license.txt

frappe.ui.form.on('Payment Method', {
    validate(frm) {


            // تحقق من أن المسؤول الرئيسي موجود
            if (!frm.doc.method_name) {
            frappe.msgprint("⚠ يجب اختيار طرق الدفع للشبكة."); // رسالة تظهر للمستخدم
            frappe.validated = false;  // يمنع الحفظ
            }



            //-------------------اظهار رسالة للتأكيد---------------------------
            if (frm.doc.status && !frm.doc.__confirmed) {
            frappe.validated = false;  // يمنع الحفظ مؤقتًا

            frappe.confirm(
                'هل أنت متأكد أنك تريد حفظ طرق الدفع؟',
                function () {
                    // المؤكد
                    frm.doc.__confirmed = true;

                    // حفظ النموذج مباشرة والتحقق من النجاح
                    frm.save().then(() => {
                        // التحقق إذا لم يحدث خطأ أثناء الحفظ
                        if (!frm.doc.__unsaved) {
                            frappe.show_alert({
                                message: '✅ تم حفظ طرق الدفع بنجاح',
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



    }
});
     
