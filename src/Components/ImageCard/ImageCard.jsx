import PropTypes from "prop-types";
import style from "./ImageCard.module.css";

const ImageCard = ({ image, onClick }) => {
  return (
    <div className={style.imageCard} onClick={onClick}>
      <img
        src={image.urls.full || image.urls.regular}
        alt={image.alt_description}
      />
    </div>
  );
};

ImageCard.propTypes = {
  image: PropTypes.shape({
    urls: PropTypes.shape({
      full: PropTypes.string,
      regular: PropTypes.string,
    }).isRequired,
    alt_description: PropTypes.string,
  }).isRequired,
  onClick: PropTypes.func.isRequired,
};

export default ImageCard;
