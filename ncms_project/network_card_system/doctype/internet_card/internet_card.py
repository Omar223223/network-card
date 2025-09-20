# Copyright (c) 2025, Omar Al_Sharif and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
from frappe.utils import today

class InternetCard(Document):

    def before_insert(self):
        # إذا لم يتم إدخال تاريخ الإضافة، يتم تعيينه تلقائيًا لتاريخ اليوم
        if not self.creation_date:
            self.creation_date = today()



    def validate(self):
    #------------------------------دوال اساسية ------------------------------
        self.validate_required_fields()
        self.validate_unique()




    #-------------------------------------دوال فرعية------------------------------------
    def validate_required_fields(self):
        # التحقق من الحقول الإلزامية والفريدة
        if not self.card_number:
            frappe.throw("⚠ رقم البطاقة مطلوب.")

        if not self.pin_code:
            frappe.throw("⚠ الرقم السري للبطاقة مطلوب.")
        
        # التحقق من الشبكة التابعة
        if not self.parent_network:
            frappe.throw("⚠ يجب اختيار الشبكة التابعة للبطاقة.")

        # التحقق من فئة البطاقة
        if not self.card_category:
            frappe.throw("⚠ يجب اختيار فئة البطاقة.")

   
    #---------------------------------دوال خاصة----------------------------------------
    def validate_unique(self):
         # التحقق من unique (فريد) - إضافي إذا أردت التأكد
        if frappe.db.exists("Internet Card", {"card_number": self.card_number, "name": ["!=", self.name]}):
            frappe.throw(f"⚠ رقم البطاقة '{self.card_number}' موجود مسبقًا.")

        if frappe.db.exists("Internet Card", {"pin_code": self.pin_code, "name": ["!=", self.name]}):
            frappe.throw(f"⚠ الرقم السري '{self.pin_code}' موجود مسبقًا.")

        if not frappe.db.exists("Card Category", self.card_category):
            frappe.throw(f"⚠ الفئة '{self.card_category}' غير موجودة.")

        if not frappe.db.exists("Network", self.parent_network):
            frappe.throw(f"⚠ الشبكة '{self.parent_network}' غير موجودة.")
        

