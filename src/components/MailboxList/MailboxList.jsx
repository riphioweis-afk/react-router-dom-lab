import { Link } from 'react-router-dom';
import './MailboxList.css';

const MailboxList = ({ mailboxes }) => {
  return (
    <div className="mailbox-list-container">
      <div className="list-header">
        <h1 className="list-title">📮 All Mailboxes</h1>
        <p className="list-subtitle">
          {mailboxes.length} {mailboxes.length === 1 ? 'mailbox' : 'mailboxes'} registered
        </p>
      </div>

      {mailboxes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h2>No mailboxes yet</h2>
          <p>Create your first mailbox to get started!</p>
          <Link to="/new-mailbox" className="empty-cta">
            Create Mailbox
          </Link>
        </div>
      ) : (
        <div className="mailbox-grid">
          {mailboxes.map((mailbox) => (
            <Link
              key={mailbox._id}
              to={`/mailboxes/${mailbox._id}`}
              className="mail-box"
            >
              <div className="box-number">#{mailbox._id}</div>
              <div className="box-icon">📬</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MailboxList;