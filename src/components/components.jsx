function Footer({page, limit, setpage, setlimit}) {

    return (
        <footer className="footer">
            <div className="footertop">
                <div className="footertext">
                    <span>Chromia archive</span>

                    <h2>
                        Keep exploring
                        <br />
                        <i>beautiful things.</i>
                    </h2>
                </div>

                <div className="footernote">
                    <span>Gallery navigation</span>
                    <p>
                        Browse the visual archive
                        <br />
                        at your own pace.
                    </p>
                </div>
            </div>

            <div className="footercontrols">
                <div className="pagination">
                    <button className="pagebutton">←</button>

                    <button className={`pagebutton ${page === 1 ? "active" : ""}`} onClick={() => setpage(1)} >01</button>
                    <button className={`pagebutton ${page === 2 ? "active" : ""}`} onClick={() => setpage(2)} >02</button>
                    <button className={`pagebutton ${page === 3 ? "active" : ""}`} onClick={() => setpage(3)} >03</button>
                    <button className={`pagebutton ${page === 4 ? "active" : ""}`} onClick={() => setpage(4)} >04</button>
                    <button className={`pagebutton ${page === 5 ? "active" : ""}`} onClick={() => setpage(5)} >05</button>
                    
                    <button className="pagebutton">→</button>
                </div>

                <div className="limitbox">
                    <span>Images per page</span>

                    <select className="limitselect" value={limit} onChange={(e) =>{
                        setlimit(Number(e.target.value))
                    }}>
                        <option value="11">11 images</option>
                        <option value="15">15 images</option>
                        <option value="20">20 images</option>
                        <option value="25">25 images</option>
                        <option value="32">32 images</option>
                    </select>
                </div>
            </div>

            <div className="footerbottom">
                <span>© 2026 Chromia</span>
                <span>Made for visual minds</span>
                <span>Made BY Saim Noorani</span>
                <span>01 — 09</span>
            </div>
        </footer>
    );
}

export default Footer;