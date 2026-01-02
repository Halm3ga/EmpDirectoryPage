import Styles from './EmpPanelLayout.module.css'

function EmpPanelLayout(props){
    return(
        <div className={Styles.Panel}>
            <div className={Styles.imgpanel}>
                <img src={props.coverPh} className={Styles.cover} alt="cover" />
            </div>

            <img src={props.avatarPh} className={Styles.avatar} alt="avatar" />

            <div className={Styles.desc}>
                <div className={Styles.titleRow}>
                    <p className={Styles.namedata}>{props.name}</p>
                    <span className={Styles.ageBadge}>Age: {props.age}</span>
                </div>
                <p className={Styles.emaildata}>{props.email}</p>
                <div className={Styles.meta}>
                    <span className={Styles.iddata}>ID: {props.id}</span>
                    <span className={Styles.citydata}>{props.city}</span>
                    <span className={Styles.countrydata}>{props.country}</span>
                </div>
                <div className={Styles.statusdata}>{props.status}</div>

                <div className={Styles.skillRow}>
                    <span className={Styles.label}>Skills</span>
                    <span className={Styles.skillsdata}>{props.skills}</span>
                </div>

                <div className={Styles.hobbiesRow}>
                    <span className={Styles.label}>Hobbies</span>
                    <p className={Styles.hobbiesdata}>{props.hobbies}</p>
                </div>
                <img src={props.favfoodPh} className={Styles.fav} alt="fav food" />
            </div>
        </div>
    );
}

export default EmpPanelLayout