import {useMemo} from 'react'

export default function ShoppingCart() {
    const cartItems=[
        {id:1,name:'Sản phẩm A',price:1000000,quantity:2,},
        {id:2,name:'Sản phẩm B',price:2000000,quantity:1,}  
    ];
  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);
  return (
    <div>
        <h3>Bài 1</h3>
        <h2>Giỏ hàng</h2>
      <ol>
        {cartItems.map(item => (
          <li key={item.id}>
            {item.name} - {item.price.toLocaleString()} VND x {item.quantity}
          </li>
        ))}
      </ol>
      <h3>Tổng cộng: {total.toLocaleString()} VND</h3>
    </div>
  )
}
