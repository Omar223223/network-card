# Copyright (c) 2025, Omar Al_Sharif and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class Network(Document):
    def validate(self):
    # ---------------- دوال اساسية -------------------
     self.validate_required_fields()
     self.validate_unique()



    # ----------------------- دوال فرعية ---------------------------
    def validate_required_fields(self):

        # التحقق من وجود اسم الشبكة
        if not self.network_name:
            frappe.throw("⚠ اسم الشبكة مطلوب.")

        # التحقق من المسؤول الرئيسي
        if not self.main_network_admin:
            frappe.throw("⚠ المسؤول الرئيسي للشبكة مطلوب.")


    #------------------------------دوال خاصة-----------------------------------
    def validate_unique(self):

        # التأكد من أن المسؤول موجود فعليًا
        if self.main_network_admin and not frappe.db.exists("Network Admin", self.main_network_admin):
            frappe.throw(f"⚠ المسؤول '{self.main_network_admin}' غير موجود في Network Admin.")



