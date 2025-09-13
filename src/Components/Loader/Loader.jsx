import { TailSpin } from "react-loader-spinner";
import style from "./Loader.module.css";

const Loader = () => {
  return (
    <div className={style.loaderContainer}>
      <TailSpin color="#800000" height={50} width={50} />
    </div>
  );
};

export default Loader;
