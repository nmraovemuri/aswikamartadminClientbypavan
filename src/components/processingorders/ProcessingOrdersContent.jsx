import React, { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useGetCustomerDetailsByIdQuery, useDeleteCustomerByAdminMutation } from 'src/services/customerApi'
import { useGetOrderDetailsByIDQuery } from 'src/services/ordersApi'

const ProcessingOrdersContent = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const { isLoading, data, refetch } = useGetOrderDetailsByIDQuery(id)
  const [deleteCustomerFn] = useDeleteCustomerByAdminMutation()

  useEffect(() => {
    refetch()
  }, [id])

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

//   const handleCategoryDelete = async () => {
//     if (window.confirm("Are you sure you want to delete this customer?")) {
//       try {
//         const response = await deleteCustomerFn(id).unwrap()
//         if (response.status === 'failed') {
//           toast.error("You cannot delete..It has shipping address data.")
//         } else {
//           toast.success("Customer deleted successfully.")
//           navigate("/customers/list", { state: { refresh: true } })
//         }
//       } catch (error) {
//         console.error("Failed to delete customer:", error)
//         toast.error("Failed to delete customer.")
//       }
//     }
//   }

  const customerId = data?.shipping_address?.customer_id || 'N/A'
  const billing = data?.billing_address || {}
  const shipping = data?.shipping_address || {}
  const orderList = data?.orderList || []
  const orderId = orderList?.[0]?.order_id || 'N/A'

  return (
    <>
      {isLoading && <b>Loading...</b>}
      {!isLoading && data && (
        <div className="card stretch stretch-full">
          <div className="card-body">
            <div className="row w-100">
              <div className="col-md-6">
                <h4 className="modal-title">Order Details:</h4>
                <div className="table-responsive">
                  <table className="table">
                    <tbody>
                        <tr>
                        <td><strong>Order ID:</strong></td>
                        <td colSpan="3"><strong>{orderId}</strong></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="col-md-6"></div>
            </div>
            <div className="row w-100">
              {/* Billing Address */}
              <div className="col-md-6">
                <h4 className="modal-title">Billing Address:</h4>
                <hr />
                <div className="table-responsive">
                  <table className="table">
                    <tbody>
                      <tr>
                        <td>Customer ID:</td>
                        <td>{customerId}</td>
                        <td>Name:</td>
                        <td>{billing.first_name} {billing.last_name}</td>
                      </tr>
                      <tr>
                        <td>Email:</td>
                        <td>{billing.email_id}</td>
                        <td>Mobile:</td>
                        <td>{billing.mobile}</td>
                      </tr>
                      <tr>
                        <td>Created:</td>
                        <td>{formatUnix(billing.created_date)}</td>
                        <td>Updated:</td>
                        <td>{formatUnix(billing.updated_date)}</td>
                      </tr>
                      <tr>
                        <td>Address Field1:</td>
                        <td>{billing.addr_field1}</td>
                        <td>Field2:</td>
                        <td>{billing.addr_field2}</td>
                      </tr>
                      <tr>
                        <td>Field3:</td>
                        <td>{billing.addr_field3}</td>
                        <td>Field4:</td>
                        <td>{billing.addr_field4}</td>
                      </tr>
                      <tr>
                        <td>Field5:</td>
                        <td>{billing.addr_field5}</td>
                        <td>Field6:</td>
                        <td>{billing.addr_field6}</td>
                      </tr>
                       <tr>
                        <td>City:</td>
                        <td>{billing.city}</td>
                        <td>State:</td>
                        <td>{billing.state}</td>
                      </tr>
                       <tr>
                        <td>Country:</td>
                        <td>{billing.country}</td>
                        <td>PIN Code:</td>
                        <td>{billing.pin_code}</td>
                      </tr>
                      {/* <tr>
                        <td><strong>Order ID:</strong></td>
                        <td colSpan="3"><strong>{orderId}</strong></td>
                      </tr> */}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="col-md-6">
                <h4 className="modal-title">Shipping Address:</h4>
                <hr />
                <div className="table-responsive">
                  <table className="table">
                    <tbody>
                      <tr>
                        <td>Customer ID:</td>
                        <td>{customerId}</td>
                        <td>Name:</td>
                        <td>{shipping.first_name} {shipping.last_name}</td>
                      </tr>
                      <tr>
                        <td>Email:</td>
                        <td>{shipping.email_id}</td>
                        <td>Mobile:</td>
                        <td>{shipping.mobile}</td>
                      </tr>
                      <tr>
                        <td>Created:</td>
                        <td>{formatUnix(shipping.created_date)}</td>
                        <td>Updated:</td>
                        <td>{formatUnix(shipping.updated_date)}</td>
                      </tr>
                      <tr>
                        <td>Address Field1:</td>
                        <td>{shipping.addr_field1}</td>
                        <td>Field2:</td>
                        <td>{shipping.addr_field2}</td>
                      </tr>
                      <tr>
                        <td>Field3:</td>
                        <td>{shipping.addr_field3}</td>
                        <td>Field4:</td>
                        <td>{shipping.addr_field4}</td>
                      </tr>
                      <tr>
                        <td>Field5:</td>
                        <td>{shipping.addr_field5}</td>
                        <td>Field6:</td>
                        <td>{shipping.addr_field6}</td>
                      </tr>
                      <tr>
                        <td>City:</td>
                        <td>{shipping.city}</td>
                        <td>State:</td>
                        <td>{shipping.state}</td>
                      </tr>
                      <tr>
                        <td>Country:</td>
                        <td>{shipping.country}</td>
                        <td>Pincode:</td>
                        <td>{shipping.pin_code}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            
            {/* Order List Section */}
            <div className="row mt-4">
              <div className="col-12">
                <h4>Order List:</h4>
                <hr />
                <table className="table table-bordered table-striped">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Product Name</th>
                      <th>Unit</th>
                      <th>MRP</th>
                      <th>Sale Price</th>
                      <th>Qty</th>
                      <th>Discount</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderList.map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>
                        <td>{item.product_name}</td>
                        <td>{item.unit_value} {item.unit_type}</td>
                        <td>₹{item.mrp}</td>
                        <td>₹{item.sale_price}</td>
                        <td>{item.quantity}</td>
                        <td>₹{item.discount_amount} ({item.discount_percentage}%)</td>
                        <td>₹{item.total_amount}</td>
                      </tr>
                    ))}
                    {orderList.length === 0 && (
                      <tr>
                        <td colSpan="8" className="text-center">No orders found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* <div className="mt-3">
              <button onClick={handleCategoryDelete} className="btn btn-danger">Delete Customer</button>
            </div> */}
          </div>
        </div>
      )}
    </>
  )
}

export default ProcessingOrdersContent
