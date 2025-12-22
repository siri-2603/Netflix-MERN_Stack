import requests from "../movieApi.js"
import Scroll from "../Components/Scroll.jsx";

const HomeScreen = () => {
  return (
    <div className="min-vh-100 bg-dark text-white">
      
      <Scroll URL={requests.fetchTrending} title={'Trending Now'} />

      <Scroll 
        URL={requests.fetchNetflixOriginals} 
        title={'Netflix Originals'} 
      />

      <Scroll URL={requests.fetchActionMovies} title={'Action Movies'} />
      <Scroll URL={requests.fetchComedyMovies} title={'Comedy Movies'} />
      <Scroll URL={requests.fetchRomanceMovies} title={'Romance Movies'} />
      <Scroll URL={requests.fetchHorrorMovies} title={'Horror Movies'} />
      <Scroll URL={requests.fetchTopRated} title={'Top Rated'} />
      <Scroll URL={requests.fetchDocumentaries} title={'Documentaries'} />
      
    </div>
  );
}

export default HomeScreen;