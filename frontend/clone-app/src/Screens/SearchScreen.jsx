import { useEffect, useState } from 'react';
import {Col, Container, FloatingLabel,Form,Modal,Row} from 'react-bootstrap'
import { useSelector } from 'react-redux';
import MovieContainer from '../Components/MovieContainer';
import YouTube from 'react-youtube';
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";

const SearchScreen = () => {

  const [query,setQuery] = useState('');
  const [results,setResults] = useState([]);

  const {userInfo} = useSelector((s) => s.auth);
  const navigate = useNavigate();

  const [trailerKey,setTrailerKey] = useState('');
  const [overview,setOverview] = useState('');
  const [showModal,setShowModal] = useState(false);

  useEffect(() => {
    const handleSearch = async () => {
      if(!query.trim()) {
        setResults([]);
        return;
      }

      try {
        const API_KEY = import.meta.env.VITE_MOVIE_API_KEY;

        const res = await fetch(`https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&language=en-US&query=${query}&page=1&include_adult=false`);

        const data = await res.json();
        const new_data = data.results.filter((movie) => movie.media_type == 'tv' || movie.media_type == 'movie')
        setResults(new_data);
      }
      catch(err) {
        console.log(err);
      }
    }
    const timeoutId = setTimeout(handleSearch,800);
    
    return () => clearTimeout(timeoutId);
  },[query]);

  const fetchTrailer = async (movie) => {
    if(!userInfo) {
      toast.warning('Log In To Continue');
      navigate('/login')
    }
    setTrailerKey('');

    try {
      const API_KEY = import.meta.env.VITE_MOVIE_API_KEY;
      const id = movie.id || movie.movieId;

      const res = await fetch(`https://api.themoviedb.org/3/${movie.media_type}/${id}/videos?api_key=${API_KEY}&language=en-US`);
      
      const data = await res.json();
      const arr = data.results;

      const vid = arr.find((obj) => obj.site == 'YouTube' && obj.type == "Trailer") || arr.find((obj) => obj.site == 'YouTube' && obj.type == "Teaser") || arr.find((obj) => obj.site == 'YouTube');

      if(vid) setTrailerKey(vid.key);
      else toast.error('Trailer/Teaser Unavailable')
      setOverview(movie.overview || 'No Overview');
      setShowModal(true);
    }
    catch(err) {
      console.log(err);
      toast.error('Network error');
    }

  }

  const opts = {
    height: '400',
    width: '100%',
    playerVars: { autoplay: 1 },
  };

  return (
    <>
      <div className='min-vh-100 p-2' style={{backgroundColor:'rgb(18,18,18)'}}>
        
        <Container >
            <Row className='justify-content-center align-items-center'> 
              <Col xs={10} md={6} lg={6}>
                <FloatingLabel controlId="Search" label="Search" className='mb-3' data-bs-theme="dark">
                  <Form.Control className='border-0 shadow-none' type="text" value={query} onChange={(e)=> setQuery(e.target.value)}/>
                </FloatingLabel>
              </Col>
            </Row>
        </Container>
        
        <Container>
          <Row className='g-4'>
            {
              results.map((movie) => 
              <Col key={movie.id} xs={6} md={3} lg={2} onClick={() => fetchTrailer(movie)}>
                <MovieContainer 
                      title={movie.title || movie.name} 
                      image={movie.poster_path} 
                      movieId={movie.id} 
                      overview={movie.overview} 
                      path={'search'}
                    />
              </Col>)
            }
            {
            results.length === 0 && query && (
               <div className="text-center text-white mt-5">No results found</div>
            )}
          </Row>
        </Container>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Modal.Header closeButton closeVariant="white" className="bg-dark text-white border-0">
              <Modal.Title>Watch Trailer</Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark text-white border-0">
          {!trailerKey && <h1>Trailer Not Found</h1>}
          {trailerKey && <YouTube videoId={trailerKey} opts={opts}/>}
          <Modal.Title className="mt-3">Story Overview</Modal.Title>
          <p>{overview}</p>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default SearchScreen;