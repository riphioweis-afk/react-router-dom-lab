import { useParams } from 'react-router-dom';
import './MailboxDetails.css';

const MailboxDetails = ({ mailboxes }) => {
  const { mailboxId } = useParams();
  const selectedBox = mailboxes.find(
    (mailbox) => mailbox._id === Number(mailboxId)
  );

  if (!selectedBox) {
    return (
      <div className="mailbox-details-container">
        <div className="not-found-card">
          <div className="not-found-icon">📭</div>
          <h1 className="not-found-title">Mailbox Not Found!</h1>
          <p className="not-found-text">
            The mailbox you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  const getSizeColor = (size) => {
    switch (size) {
      case 'Small':
        return '#4a90e2';
      case 'Medium':
        return '#d4a574';
      case 'Large':
        return '#e67e22';
      default:
        return '#666';
    }
  };

  return (
    <div className="mailbox-details-container">
      <div className="details-card">
        <div className="details-header">
          <div className="header-icon">📬</div>
          <div className="header-text">
            <h1 className="details-title">Mailbox #{selectedBox._id}</h1>
            <p className="details-subtitle">PO Box Information</p>
          </div>
        </div>

        <div className="details-content">
          <div className="detail-row">
            <span className="detail-label">Box Number</span>
            <span className="detail-value box-number-value">#{selectedBox._id}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Box Owner</span>
            <span className="detail-value">{selectedBox.boxOwner}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Box Size</span>
            <span 
              className="detail-value size-badge"
              style={{ backgroundColor: getSizeColor(selectedBox.boxSize) }}
            >
              {selectedBox.boxSize}
            </span>
          </div>
        </div>

        <div className="details-footer">
          <div className="footer-decoration"></div>
          <p className="footer-text">Official USPS Post Office Box</p>
          <div className="footer-decoration"></div>
        </div>
      </div>
    </div>
  );
};

export default MailboxDetails;