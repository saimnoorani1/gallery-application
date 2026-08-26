import { useEffect, useState } from "react";
import "./App.css";
import Footer from "./components/components";
import axios, { Axios } from "axios";



function App() {
  const [data, setdata] = useState([]);
  const [page, setpage] = useState(1)
  const [limit, setlimit] = useState(11)

  const user = async () => {
    try {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
      setdata(response.data)

    } catch (error) {
      console.log("Error : ", error);
    }
  };

  function viewimg(picurl) {
    window.open(picurl, '_blank');

  }


  useEffect(() => {
    user();
  }, [limit, page]);

  return (
    <div className="app">
      <div className="backgroundglow glowone"></div>
      <div className="backgroundglow glowtwo"></div>

      <header className="header">
        <div className="logo">
          <div className="logomark">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div>
            <h1>Chromia</h1>
            <p>Visual color archive</p>
          </div>
        </div>

        <div className="headerstatus">
          <span className="statusdot"></span>
          <span>Curated gallery</span>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="herotext">
            <span className="eyebrow">A collection of Images</span>

            <h2>
              Find beauty
              <br />
              <i>in every shade.</i>
            </h2>

            <p>
              Explore a collection of beautiful images, colors and visual
              moments created for curious eyes.
            </p>
          </div>

          <div className="heroart">
            <div className="outercircle"></div>
            <div className="innercircle"></div>

            <div className="colorcircle">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <span className="artnumber">01 / {limit}</span>
          </div>
        </section>

        <section className="gallery">
          <div className="gallerytitle">
            <div>
              <span className="sectionnumber">{page}</span>
              <h3>Latest collection</h3>
            </div>

            <p>
              Selected visuals
              <br />
              for curious eyes.
            </p>
          </div>

          <div className="gallerygrid">
            {data.length > 0 ? (
              data.map((item, index) => (

                <article className="gallerycard" key={item.id}>
                  <div className="cardimage">
                    <img
                      src={item.download_url}
                      alt={item.author}
                    />
                    <div className="cardoverlay">
                      <span onClick={() => viewimg(item.download_url)}>View image</span>
                      <button className="viewbutton" onClick={() => viewimg(item.download_url)}>↗</button>
                    </div>
                  </div>

                  <div className="cardinfo">
                    <div>
                      <h3>Image / {index + 1}</h3>
                      <h2>{item.author}</h2>
                    </div>

                    <span className="cardnumber">
                      {index + 1 < 10 ? `0${index + 1}` : index + 1}
                    </span>
                  </div>
                </article>

              ))
            ) : (
              <div className="loadingcontainer">
                <div className="chromialoader"></div>
                <p className="loadingtext">Fetching Archive...</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer
        page={page}
        limit={limit}
        setpage={setpage}
        setlimit={setlimit}


      />
    </div>
  );
}

export default App;