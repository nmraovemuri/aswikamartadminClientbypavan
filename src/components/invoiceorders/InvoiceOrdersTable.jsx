import React, { useEffect } from 'react';
import './Invoice.css'; // move the CSS to a separate file if needed
import { useNavigate, useParams } from 'react-router-dom';
import { useGetOrderDetailsByIDQuery } from 'src/services/ordersApi';

const InvoiceOrdersTable = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    
    const { isLoading, data, refetch } = useGetOrderDetailsByIDQuery(id)
      //const [deleteCustomerFn] = useDeleteCustomerByAdminMutation()
      //console.log("data",data?.orderList?.[0].order_id)
      const formatUnix = (unix) => {
            if (!unix) return 'N/A'
            return new Date(unix * 1000).toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            })
        }
      var emailId=data?.billing_address?.email_id;
      var orderId=data?.orderList?.[0].order_id;
      var customerId=data?.billing_address?.customer_id;
      var firstName=data?.billing_address?.first_name;
      var lastName=data?.billing_address?.last_name;
      var mobile=data?.billing_address?.mobile;
      var strDate=formatUnix(data?.billing_address?.created_date)
      let address = data?.billing_address?.addr_field1+", "+data?.billing_address?.addr_field2+"\n"
                    +data?.billing_address?.addr_field3+", "+data?.billing_address?.addr_field4+"\n"+
                    data?.billing_address?.addr_field5+", "+data?.billing_address?.addr_field6;
        let totalDiscount = 0;
        let totalTax = 0;
        let totalAmount = 0;
    useEffect(() => {
        refetch()
      }, [id])
  return (
    <div className="invoice-body">
      <header className="clearfix">
        <div id="logo">
          <img src="/images/logo/logo.png" alt="Logo" />
        </div>
        <h1>INVOICE</h1>
        <div id="company" className="clearfix">
          <div>Aswikamart</div>
          <div>GST : 1362104000192</div>
          <div>6-102 KMG Function Hall Road,<br />Chintal,</div>
          <div>Hyderabad</div>
          <div>Telangana -54</div>
          <div>
            <a href={`mailto:${emailId}`}>customersupport@aswikamart.com</a>
          </div>
        </div>
        <div id="project">
          <div><span>Order Number:</span> {orderId}</div>
          <div><span>Customer Number:</span> {customerId}</div>
          <div><span>Customer Name:</span> {firstName} {lastName}</div>
          <div><span>Mobile:</span> {mobile}</div>
          <div><span>EMAIL:</span> <a href={`mailto:${emailId}`}>{emailId}</a></div>
          <div><span>Date of Purchase:</span> {strDate}</div>
          <div><span>Billing Address:</span> {address}</div>
        </div>
      </header>
    <br/>
      <main>
        <table>
          <thead>
            <tr>
              <th>Sl.No.</th>
              <th>Product</th>
              <th>Units</th>
              <th>MRP</th>
              <th>Discount</th>
              <th>Unit <br />Price</th>
              <th>Taxable <br />Value</th>
              <th>GST</th>
              <th>SGST</th>
              <th>CGST</th>
              <th>Quantity</th>
              <th>Total <br />Value</th>
            </tr>
          </thead>
          <tbody>
            {data?.orderList?.map((item, index) => 
            {
                let taxable_value = (item.sale_price/(1 + item.gst_slab/100)).toFixed(2);
                let sgst = (taxable_value * item.gst_slab/200).toFixed(2);
                totalDiscount+=parseFloat(item.discount_amount || 0)
                totalTax+=parseFloat(item.gst_slab || 0)
                totalAmount+=parseFloat(item.total_amount || 0)
               return (
                    <tr key={index}>
                        <td>{index + 1}</td>
                        <td className="service">{item.product_name}</td>
                        <td>{item.unit_value+" "+item.unit_type}</td>
                        <td>{item.mrp}</td>
                        <td>{item.discount_amount }</td>
                        <td>{item.sale_price}</td>
                        <td>{taxable_value}</td>
                        <td>{item.gst_slab }</td>
                        <td>{sgst}</td>
                        <td>{sgst}</td>
                        <td>{item.quantity }</td>
                        <td>{item.total_amount}</td>
                    </tr>
            )}
            )}
            <tr>
              <td colSpan="10" style={{ textAlign: 'right' }}>Discount</td>

              <td className="total">Rs.{totalDiscount.toFixed(2)}</td>
            </tr>
            <tr>
              <td colSpan="10" style={{ textAlign: 'right' }}>TAX(GST)</td>
              <td className="total">Rs.{totalTax.toFixed(2)}</td>
            </tr>
            <tr style={{ fontWeight: 'bold' }}>
              <td colSpan="10" className="grand total" style={{ textAlign: 'right' }}>GRAND TOTAL</td>
              <td className="grand total">Rs.{totalAmount.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>

        <div id="notices">
          <div>NOTICE:</div>
          <div className="notice">
            As per Section 31 of CGST Act Read with Rules, invoice is issued at the point of delivering the goods.
          </div>
        </div>
      </main>

      <div>
        Invoice was created on a computer and is valid without the signature and seal.
      </div>
    </div>
  );
};

export default InvoiceOrdersTable;
