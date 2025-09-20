# Copyright (c) 2025, Omar Al_Sharif and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class PurchaseTransaction(Document):

 

    def validate(self):
    #------------------------------دوال اساسية ------------------------------
        self.validate_required_fields()


    #-------------------------------------دوال فرعية------------------------------------
    def validate_required_fields(self):
        # التحقق من الحقول الإلزامية والفريدة
        if not self.customer_name:
            frappe.throw("⚠ يرجى ادخال اسم العميل.")

        if not self.payment_method:
            frappe.throw("⚠ يرجى ادخال طرق الدفع.")
        















