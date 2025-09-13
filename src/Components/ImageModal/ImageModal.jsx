import PropTypes from "prop-types";
import Modal from "react-modal";
import style from "./ImageModal.module.css";

const ImageModal = ({ image, onClose }) => {
  if (!image) return null;
  return (
    <Modal
      isOpen={!!image}
      onRequestClose={onClose}
      className={style.modalContent}
      overlayClassName={style.modalOverlay}
    >
      <img src={image.urls.regular} alt={image.alt_description} />
      <button className={style.closeBtn} onClick={onClose}>
        ✖
      </button>
    </Modal>
  );
};

ImageModal.propTypes = {
  image: PropTypes.shape({
    urls: PropTypes.shape({
      small: PropTypes.string,
      regular: PropTypes.string,
      full: PropTypes.string,
    }).isRequired,
    alt_description: PropTypes.string,
  }),
  onClose: PropTypes.func.isRequired,
};

export default ImageModal;
