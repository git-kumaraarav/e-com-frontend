import CartView from '@/components/cart/CartView';
import WishlistView from '@/components/cart/WishlistView';
import {cn} from '@/lib/utils';

const CartPage = ({ className }: { className?: string }) => {
    
    return (
        <div className={cn("flex flex-col gap-section", className)}>
            <CartView></CartView>
            <div className="">
                <h2 className={cn("text-2xl font-bold tracking-tight", className)}>
                    Add from wishlist
                </h2>
                <div>
                    <WishlistView></WishlistView>
                </div>
            </div>
        </div>

    ) 
}
export default CartPage;