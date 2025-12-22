import { Container, Row, Col, Spinner,Modal } from "react-bootstrap";
import MovieContainer from "../Components/MovieContainer";
import { useGetListQuery } from '../slices/listApiSlice.js';
import { useState } from "react";
import YouTube from "react-youtube";
import { toast } from "react-toastify";

const WatchScreen = () => {
  const { data, isLoading, error } = useGetListQuery();
  const movies = data?.myList || [];

  const [trailerKey,setTrailerKey] = useState('');
  const [showModal,setShowModal] = useState(false);
  const [overview,setOverview] = useState('');

  const opts = {
    height: '350',
    width: '100%',
    playerVars: {
      autoplay: 1,
    },
  };

const fetchTrailer = async (movie) => {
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


  return (
    <>
      <div className="min-vh-100 w-100" style={{ backgroundColor: '#141414' }}>
        
        <Container className="p-4">
          <h2 className="text-white mb-4 fw-bold">My List</h2>
          
          {isLoading && <div className="text-center text-white"><Spinner animation="border" /></div>}

          {error && <h5 className="text-secondary mt-5 text-center">
              Failed to load your list
            </h5>}

          {!isLoading && movies.length === 0 && (
            <h5 className="text-secondary mt-5 text-center">
              You haven't added any movies yet.
            </h5>
          )}

          <Row className="g-4">
            {!isLoading && movies.map((movie) => (
                <Col key={movie.movieId} xs={6} md={4} lg={2} onClick={() => fetchTrailer(movie)}>
                  <MovieContainer title={movie.title || movie.name} 
                  image={movie.image} movieId={movie.movieId} path={'watch'}/>
                </Col>
              ))
            }
          </Row>
        </Container>
      </div>

      <Modal closebutton="true" show={showModal} onHide={() => setShowModal(false)} size="lg"
              centered>
      
        <Modal.Header closeButton closeVariant="white" className="bg-dark text-white border-0">
              <Modal.Title>Watch Trailer</Modal.Title>
        </Modal.Header>

        <Modal.Body className="bg-dark text-white border-0">
          {!trailerKey && <h1>Trailer Not Found</h1>}
          {trailerKey && <YouTube videoId={trailerKey}
          opts={opts}/>}
          <Modal.Title className="mt-3">Story Overview</Modal.Title>
          {overview}
        </Modal.Body>

      </Modal>
    </>
  );
}

export default WatchScreen;