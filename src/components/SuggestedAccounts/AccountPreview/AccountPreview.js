import classNames from "classnames/bind";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import Button from "~/components/Button";
import styles from "./AccountPreview.module.scss";

const cx = classNames.bind(styles);

function AccountPreview() {
    return (
        <div className={cx("wrapper")}>
            <header className={cx("header")}>
                <img
                    className={cx("avatar")}
                    src="https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/87a79caf81ec09684c7b6fc6a8372f01~c5_100x100.jpeg?lk3s=a5d48078&nonce=34143&refresh_token=9500e15c53238a2f9c6e0563846a08b9&x-expires=1717246800&x-signature=v%2FB4%2FWCpvx%2F%2BdAagEK6vKx9ff%2BU%3D&shp=a5d48078&shcp=b59d6b55"
                    alt=""
                />
                <Button className={cx("follow-btn")} primary>
                    Follow
                </Button>
            </header>
            <div className={cx("body")}>
                <p className={cx("nickname")}>
                    <strong>eliekim3525</strong>
                    <FontAwesomeIcon className={cx("check")} icon={faCheckCircle} />
                </p>
                <p className={cx("name")}>Elie Kim</p>
                <p className={cx("analytics")}>
                    <strong className={cx("value")}>8.2M </strong>
                    <span className={cx("label")}>Followers</span>
                    <strong className={cx("value")}>8.2M </strong>
                    <span className={cx("label")}>Likes</span>
                </p>
            </div>
        </div>
    );
}

export default AccountPreview;
