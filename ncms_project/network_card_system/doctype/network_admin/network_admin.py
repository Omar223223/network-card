# Copyright (c) 2025, Omar Al_Sharif and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class NetworkAdmin(Document):
    # ---------------- دوال اساسية -------------------
    def validate(self):
        self.validate_required_fields()
        self.validate_unique()







    # ----------------------- دوال فرعية ---------------------------
    def validate_required_fields(self):
        # التحقق من وجود اسم المسؤول
        if not self.admin_name:
            frappe.throw("⚠ اسم المسؤول مطلوب.")
        
        # التحقق من البريد الإلكتروني
        if not self.email:
            frappe.throw("⚠ البريد الإلكتروني للمسؤول مطلوب.")
        
        # التحقق من وجود الشبكة التابعة
        if not self.parent_network:
            frappe.throw("⚠ يجب اختيار الشبكة التابعة للمسؤول.")
            
		# التحقق من وجود حساب المستخدم 
        if not self.user:
            frappe.throw("⚠ يجب اختيار حساب المستخدم التابعة للمسؤول.")



    #------------------------------دوال خاصة-----------------------------------
    def validate_unique(self):
        
        # التحقق من أن الشبكة موجودة
        if self.parent_network and not frappe.db.exists("Network", self.parent_network):
            frappe.throw(f"⚠ الشبكة '{self.parent_network}' غير موجودة.")

