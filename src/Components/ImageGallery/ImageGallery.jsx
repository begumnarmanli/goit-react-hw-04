import style from "./ImageGallery.module.css";
import ImageCard from "../ImageCard/ImageCard.jsx";
import PropTypes from "prop-types";
import React from "react";

const ImageGallery = ({ images, onImageClick }) => {
  if (!images.length) return null;
  return (
    <ul className={style.imageGallery}>
      {images.map((image) => (
        <li key={image.id}>
          <ImageCard image={image} onClick={() => onImageClick(image)} />
        </li>
      ))}
    </ul>
  );
};

ImageGallery.propTypes = {
  images: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      webformatURL: PropTypes.string.isRequired,
      tags: PropTypes.string.isRequired,
    })
  ).isRequired,
  onImageClick: PropTypes.func.isRequired,
};

export default ImageGallery;
