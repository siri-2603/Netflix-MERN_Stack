import { Spinner, Modal, Button } from "react-bootstrap";
import MovieContainer from "../Components/MovieContainer";
import { useState, useEffect, useRef } from "react";
import YouTube from 'react-youtube';
import { toast } from 'react-toastify';
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Scroll = ({ URL, title}) => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setLoading] = useState(true);

  const {userInfo} = useSelector((s) => s.auth);
  const navigate = useNavigate();
  
  const [trailerKey, setTrailerKey] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [overview, setOverview] = useState('');
  const ScrollRef = useRef(null);

  const opts = {
    height: '400',
    width: '100%',
    playerVars: { autoplay: 1 },
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(URL);
        const data = await res.json();
        setMovies(data.results || []);
        setLoading(false);
      } catch (error) {
        console.log(error.message);
      }
    }
    fetchData();
  }, [URL]);

const fetchTrailer = async (movie) => {
  if(!userInfo) {
    toast.warning('Sign In to Continue')
    navigate('/login')
    return;
  }

  setTrailerKey('');
  setOverview('');

  try {
    const API_KEY = import.meta.env.VITE_MOVIE_API_KEY;
    const id = movie.id || movie.movieId;
    const myTitle = (movie.title || movie.name || "").toLowerCase().trim();

    let res = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`);
    let isMovie = false;

    if (res.ok) {
      const data = await res.json();
      const apiTitle = (data.title || "").toLowerCase().trim();

      if (apiTitle === myTitle || apiTitle.includes(myTitle) || myTitle.includes(apiTitle)) {
          isMovie = true; 
      }
    }

    const finalType = isMovie ? 'movie' : 'tv';
    
    const videoRes = await fetch(`https://api.themoviedb.org/3/${finalType}/${id}/videos?api_key=${API_KEY}&language=en-US`);
    const videoData = await videoRes.json();
    const results = videoData.results || [];

    const video = results.find((obj) => obj.site === 'YouTube' && obj.type === 'Trailer') 
                || results.find((obj) => obj.site === 'YouTube' && obj.type === 'Teaser')
                || results.find((obj) => obj.site === 'YouTube');

    if (video) {
      setTrailerKey(video.key);
    } else {
      setTrailerKey('');
      toast.error("No Trailer Found");
    }
    
    setOverview(movie.overview || "No overview available.");
    setShowModal(true);

  } catch (err) {
    console.log(err);
    toast.error("Network Error");
  }
}

  const slide = (direction) => {
    const slider = ScrollRef.current;
    if (slider) {
        slider.scrollLeft += direction === 'left' ? -300 : 300;
    }
  }

  if (isLoading) return (
    <div className="d-flex justify-content-center py-5">
      <Spinner animation="border" variant="light" />
    </div>
  );

  return (
    <div className="mb-3">
      <h3 className="text-white mb-2 ps-2">{title}</h3>
      
      <div className="position-relative">
        
        <Button 
          className="text-white border-0 rounded-0 p-0"
          style={{
            position: 'absolute',
            backgroundColor:'hsla(0, 0%, 0%, 0.5)',
            zIndex:10,
            top:0,
            left:0,
            height:'100%',
            width:'50px',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
          onClick={() => slide('left')}
        >
          <span className="h2 mb-0">&lt;</span>
        </Button>

        {/* Scroll Container */}
        <div 
          className="d-flex overflow-auto px-4"
          ref={ScrollRef}
          style={{ scrollBehavior: 'smooth', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
            {movies.map((movie) => (
                <div 
                    key={movie.id} 
                    onClick={() => fetchTrailer(movie)} 
                    className="flex-shrink-0 me-3"
                    style={{width:'200px', cursor: 'pointer'}}
                >
                  <MovieContainer 
                    title={movie.title || movie.name} 
                    image={movie.poster_path} 
                    movieId={movie.id} 
                    overview={movie.overview} 
                    path={''}
                  />
                </div>
            ))}
        </div>

        {/* Right Button */}
        <Button 
          className="text-white border-0 rounded-0 p-0"
          style={{
            position: 'absolute',
            backgroundColor:'hsla(0, 0%, 0%, 0.5)',
            top:0,
            right:0,
            zIndex:10,
            height:'100%',
            width:'50px',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
          onClick={() => slide('right')}
        >
          <span className="h2 mb-0">&gt;</span>
        </Button>

      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Modal.Header closeButton closeVariant="white" className="bg-dark text-white border-0">
              <Modal.Title>Watch Trailer</Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark text-white border-0">
          {!trailerKey && <h1>Trailer Not Found</h1>}
          {trailerKey && <YouTube videoId={trailerKey} opts={opts} />}
          <Modal.Title className="mt-3">Story Overview</Modal.Title>
          <p>{overview}</p>
        </Modal.Body>
      </Modal>

    </div>
  );
}

export default Scroll;