function RightSection({imageUrl, productName, productDescription, linkName }) {
    return (<div className="container mt-5 text-muted">

        <div className="row justify-content-between mx-4 align-items-center">
            <div className="col-4 pt-5 h-100">
                <h4>{productName}</h4>
                <p>{productDescription}</p>

                {linkName ? <a href="" className="blue-link" >
                    {linkName}<i className="fa-solid fa-arrow-right"></i>
                </a> : null}
            </div>

            <div className="col-7 text-center">
                <img src={`media/images/${imageUrl}`} alt="" className="img-fluid" />
            </div>

        </div>
    </div>);
}

export default RightSection;