import PropTypes from "prop-types";
import classNames from "classnames/bind";
import styles from "./SuggestedAccounts.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";

const cx = classNames.bind(styles);

function AccountItem() {
    return (
        <div className={cx("account-item")}>
            <img
                className={cx("avatar")}
                src="https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/87a79caf81ec09684c7b6fc6a8372f01~c5_100x100.jpeg?lk3s=a5d48078&nonce=34143&refresh_token=9500e15c53238a2f9c6e0563846a08b9&x-expires=1717246800&x-signature=v%2FB4%2FWCpvx%2F%2BdAagEK6vKx9ff%2BU%3D&shp=a5d48078&shcp=b59d6b55"
                alt=""
            />
            <div className={cx("item-info")}>
                <p className={cx("nickname")}>
                    <strong>eliekim3525</strong>
                    <FontAwesomeIcon className={cx("check")} icon={faCheckCircle} />
                </p>
                <p className={cx("name")}>Elie Kim</p>
            </div>
        </div>
    );
}

AccountItem.propTypes = {};

export default AccountItem;
