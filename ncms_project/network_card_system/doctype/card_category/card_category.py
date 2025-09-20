# Copyright (c) 2025, Omar Al_Sharif and contributors
# For license information, please see license.txt



import frappe
from frappe.model.document import Document

class CardCategory(Document):
    def validate(self):
        # التحقق من أن اسم الفئة موجود
        if not self.category_name:
            frappe.throw("⚠ اسم الفئة مطلوب.")
        
        # التحقق من وجود الشبكة التابعة
        if not self.parent_network:
            frappe.throw("⚠ يجب اختيار الشبكة التابعة للفئة.")
            
		# التحقق من وجود قيمة البطاقة
        if not self.card_value:
            frappe.throw("⚠ يجب اختيار قيمه البطاقة للفئة.")
            
		# التحقق من قيمة البطاقة
        if self.card_value is None or self.card_value <= 0:
            frappe.throw("⚠ قيمة البطاقة يجب أن تكون أكبر من صفر.")
        
        # التأكد من أن الشبكة موجودة في DocType Network
        if self.parent_network and not frappe.db.exists("Network", self.parent_network):
            frappe.throw(f"⚠ الشبكة '{self.parent_network}' غير موجودة.")

