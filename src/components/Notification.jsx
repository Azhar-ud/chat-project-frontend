const Notification = (props) => {
  return (
    <>
      <div className="alert alert-primary" role="alert">
        {props.notification}
      </div>
    </>
  );
};

export default Notification;
