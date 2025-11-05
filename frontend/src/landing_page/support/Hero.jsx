function Hero() {
    return (
        <div className="bg-light py-5 text-muted">
            <div className="px-5 d-flex justify-content-between">
                <h1>Support Portal</h1>
                <div>
                    <button className="btn btn-primary px-4">My Tickets</button>
                </div>
            </div>

            <div className="px-5 pt-4"> <form className="d-flex gap-4" role="search">
                <input className="form-control px-4 py-3" type="search" placeholder="Eg: How do i open my account, How do i activate F&O.." aria-label="Search" />
                <button class="btn btn-outline-primary" type="submit">Search</button>
            </form></div>
        </div>
    );
}

export default Hero;