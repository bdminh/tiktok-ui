import classNames from "classnames/bind";
import styles from "./AccountItem.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import Image from "../Image";

const cx = classNames.bind(styles);

function AccountItem() {
    return (
        <div className={cx("wrapper")}>
            <Image
                className={cx("avatar")}
                src="https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/abc5be1eeafe18df397f3730902da4c1~c5_100x100.jpeg?lk3s=30310797&x-expires=1713970800&x-signature=XZeNvrKoAyWW6Jfac1qOaoiAPg8%3D"
                alt="Hoaa"
            />
            <div className={cx("info")}>
                <h4 className={cx("name")}>
                    <span>Nguyen Van A</span>
                    <FontAwesomeIcon className={cx("check")} icon={faCheckCircle} />
                </h4>
                <span className={cx("username")}>nguyenvana</span>
            </div>
        </div>
    );
}

export default AccountItem;
