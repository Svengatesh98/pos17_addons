from odoo import fields, models, api

class PosSession(models.Model):
    _inherit = 'pos.session'

    bank_diff = fields.Char(string='Bank Diff')
    bank_input = fields.Char("Bank Input")
    cash_counted_input = fields.Float("Cash Counted Input")

    def closing_data_on_screen(self, bank_diff=None, bank_input=None, cash_counted_input=None):
        if self.bank_diff and self.bank_input and self.cash_counted_input:
            # Return the previously stored data
            return {
                'bank_input_values': self.bank_input,
                'bank_diff_values': self.bank_diff,
                'cash_counted_values': self.cash_counted_input
            }

        
        bank_input_values = bank_input if bank_input else []
        bank_diff_values = bank_diff if bank_diff else []

        report_data = {
            'bank_input_values': bank_input_values,
            'bank_diff_values': bank_diff_values,
            'cash_counted_values': cash_counted_input
        }

        # Store the data in the session
        self.bank_input = bank_input_values
        self.bank_diff = bank_diff_values
        self.cash_counted_input = cash_counted_input

        print("Report Data from closing_data_on_screen:")
        for key, value in report_data.items():
            print(key + ":", value)

        return report_data