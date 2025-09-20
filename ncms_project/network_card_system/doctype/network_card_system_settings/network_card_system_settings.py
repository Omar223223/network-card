# Copyright (c) 2025, Omar Al_Sharif and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class NetworkCardSystemSettings(Document):
    def validate(self):
        self.validate_price()




    def validate_price(self):  
        # التحقق من الحد الأدنى للمبلغ
        if self.min_purchase_amount is not None and self.min_purchase_amount <= 0:
            frappe.throw("الحد الأدنى لمبلغ الشراء يجب أن يكون قيمة موجبة!")


    # دالة للوصول للإعدادات من أي مكان في السيرفر
    def get_settings():
        return frappe.get_single("Network Card System Settings")

