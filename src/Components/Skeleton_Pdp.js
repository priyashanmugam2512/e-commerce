export default function Skeleton_PdP(){
    return(
        <div className="product_details_section skeleton-wrapper">
            <div className="product_image_section">
            <div className="skeleton skeleton-img"></div>
            </div>
            <div className="product_detail_section">
            <p className="skeleton skeleton-title"></p>
            <p className="skeleton skeleton-price"></p>
            <ul>
                <li className="skeleton skeleton-text"></li>
                <li className="skeleton skeleton-text"></li>
                <li className="skeleton skeleton-text"></li>
                <li className="skeleton skeleton-text"></li>
                <li className="skeleton skeleton-text"></li>
            </ul>
            <p className="skeleton skeleton-desc"></p>

            <div className="quantity_container">
                <p className="skeleton skeleton-small"></p>
                <div className=" quantity_section">
                <div className="skeleton skeleton-btn"></div>
                <div className="skeleton skeleton-input"></div>
                <div className="skeleton skeleton-btn"></div>
                </div>
            </div>

            <div className="add_to_cart_section">
                <div className="skeleton skeleton-button"></div>
            </div>

            <div className="wishlist_section">
                <div className="skeleton skeleton-icon"></div>
            </div>
            </div>
        </div>
    );

}