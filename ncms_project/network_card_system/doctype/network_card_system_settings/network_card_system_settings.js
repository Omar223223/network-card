// Copyright (c) 2025, Omar Al_Sharif and contributors
// For license information, please see license.txt

frappe.ui.form.on("Network Card System Settings", {
    refresh(frm) {

        // تعطيل زر الحفظ الأصلي
        frm.disable_save();

        // إضافة زر مخصص للحفظ مع تأكيد
        frm.page.set_primary_action('💾 حفظ الإعدادات', function() {
            frappe.confirm(
                'هل أنت متأكد أنك تريد حفظ إعدادات الشبكة؟',
                function() {
                    frm.save(); // حفظ إذا وافق المستخدم
                },
                function() {
                    frappe.show_alert('تم إلغاء الحفظ');
                }
            );
        });
        },


        //-----------------------------------------------------------------//


     // يظهر لي رسالة تحت باليمين مرحبا بك باعدادات الشبكة
    onload: function(frm) {
        frappe.show_alert({
            message: 'مرحبًا بك في إعدادات الشبكة',
            indicator: 'green'
        });
    },


	
 });
