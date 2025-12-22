import { Card, Spinner} from "react-bootstrap";
import { useAddToListMutation,useDeleteFromListMutation,useGetListQuery } from "../slices/listApiSlice";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { VscAdd,VscChromeClose } from "react-icons/vsc";
import { useEffect, useState } from "react";

const MovieContainer = ({ movieId,title,image,overview}) => {
  const posterUrl = image 
  ? `https://image.tmdb.org/t/p/original${image}` 
  : "https://via.placeholder.com/500x750?text=No+Image";

  const { userInfo } = useSelector((state) => state.auth);

  const {data,isLoading} = useGetListQuery();
  const movies = data?.myList || [];

  const [addToList, { isLoading: isAdding }] = useAddToListMutation();
  const [delFromList, { isLoading: isDeleting }] = useDeleteFromListMutation();

  const isMovieInList = movies.some((movie) => movie.movieId === movieId && movie.title == title);

  const isBusy = isLoading || isAdding || isDeleting;

  const handleAdd = async (e) => {
    e.stopPropagation();
    e.preventDefault();
    try {
      await addToList({
        movieId,
        title: title || "Unknown Title",
        image: image || "", 
        overview: overview || "No description available",
      }).unwrap();
      toast.success('Added to Your Watch-List')
    }
    catch(err) {
      console.log(err);
      toast.error(err?.data?.message || "Failed to Add");
    }
  }

  const handleRemove = async (e) => {
    e.stopPropagation();
    e.preventDefault();
    try {
      await delFromList({movieId}).unwrap();
      toast.success('Removed from ur Watch-List')
    }
    catch(err) {
      console.log(err);
      toast.error("Failed to Remove to Your Watch-List")
    }
  };
  
  return (
    <Card className="h-100 bg-black text-white border-0 text-center">

      {userInfo && (<div className="rounded position-absolute end-0 top-0 p-2" style={{backgroundColor:'hsla(0, 0%, 0%, 0.7)'}}>

        {isBusy ? (
            <Spinner animation="border" size="sm" variant="light" />
          ) : isMovieInList ? (
            <VscChromeClose 
              onClick={handleRemove} 
              style={{ cursor: 'pointer', color: 'white', fontSize: '1.2rem' }} 
              title="Remove from list"
            />
          ) : (
            <VscAdd 
              onClick={handleAdd} 
              style={{ cursor: 'pointer', color: 'white', fontSize: '1.2rem' }} 
              title="Add to list"
            />
          )}
        
      </div>)}

        <Card.Img
          variant="top" 
          src={posterUrl}
          alt={title}
          style={{ objectFit:"cover",height: '280px' }}
        />
      
      <Card.Body>
        <Card.Title className="fs-5 fw-light mt-2">{title}</Card.Title>
      </Card.Body>
    </Card>
  );
}

export default MovieContainer;