// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CertificateSystem {

    // 1. Ορισμός των ρόλων του συστήματος
    enum Role { 
        None,               // 0: Χωρίς ρόλο
        Admin,              // 1: Διαχειριστής
        Issuer,             // 2: Φορέας Έκδοσης
        Holder,             // 3: Κάτοχος Πιστοποιητικού
        Verifier,           // 4: Επαληθευτής
        RevocationOfficer,  // 5: Υπεύθυνος Ανάκλησης
        Auditor             // 6: Ελεγκτής / Ρυθμιστική Αρχή
    }

    // 2. Δομή για τα στοιχεία του Χρήστη (συμφώνως με τις οδηγίες)
    struct User {
        address userAddress; // Διεύθυνση Ethereum χρήστη
        string name;         // Όνομα χρήστη ή φορέα
        Role role;           // Ρόλος χρήστη
        bool active;         // Ενεργός / Ανενεργός χρήστης
    }

    // 3. Mapping: Συνδέει τη διεύθυνση Ethereum (address) με το προφίλ του χρήστη
    mapping(address => User) public users;

    // Η διεύθυνση του Διαχειριστή
    address public admin;

    // 4. Καταστάσεις Πιστοποιητικού
    enum CertificateStatus { Active, Revoked, Expired }

    // 5. Πλήρης Δομή για το Πιστοποιητικό
    struct Certificate {
        uint256 certificateId;      // Μοναδικό αναγνωριστικό πιστοποιητικού
        string certificateType;     // Τύπος πιστοποιητικού
        address issuer;             // Διεύθυνση φορέα έκδοσης
        address holder;             // Διεύθυνση κατόχου πιστοποιητικού
        bytes32 fileHash;           // Hash του ψηφιακού αρχείου ή των δεδομένων
        uint256 issueDate;          // Ημερομηνία έκδοσης
        uint256 expiryDate;         // Ημερομηνία λήξης
        CertificateStatus status;   // Κατάσταση πιστοποιητικού
        bool revoked;               // Ένδειξη ανάκλησης
        string revocationReason;    // Λόγος ανάκλησης
    }

    // Mapping από ID πιστοποιητικού στη δομή του (private για έλεγχο πρόσβασης)
    mapping(uint256 => Certificate) private certificates;
    
    // Μετρητής για τα μοναδικά IDs των πιστοποιητικών
    uint256 public certificateCounter;

    // Events (όπως ζητούνται στις οδηγίες)
    event UserRegistered(address indexed userAddress, string name, Role role);
    event IssuerRegistered(address indexed issuerAddress, string name);
    event CertificateIssued(uint256 indexed certificateId, address indexed holder, address indexed issuer, bytes32 fileHash);
    event CertificateVerified(uint256 indexed certificateId, address indexed verifier);
    event CertificateRevoked(uint256 indexed certificateId, string reason);
    event CertificateExpired(uint256 indexed certificateId);

    // Constructor: Ορίζει αυτόματα αυτόν που κάνει το deploy ως Admin
    constructor() {
        admin = msg.sender;
        users[msg.sender] = User({
            userAddress: msg.sender,
            name: "System Administrator",
            role: Role.Admin,
            active: true
        });
    }

    // Modifiers (όπως ζητούνται στις οδηγίες)
    modifier onlyAdmin() {
        require(msg.sender == admin, "Access denied: Only Admin can perform this action");
        _;
    }

    modifier onlyIssuer() {
        require(users[msg.sender].role == Role.Issuer && users[msg.sender].active, "Access denied: Only active Issuer can issue certificates");
        _;
    }

    modifier onlyRevocationOfficer() {
        require(users[msg.sender].role == Role.RevocationOfficer && users[msg.sender].active, "Access denied: Only active Revocation Officer can revoke certificates");
        _;
    }

    modifier onlyAuditor() {
        require(users[msg.sender].role == Role.Auditor && users[msg.sender].active, "Access denied: Only active Auditor can access this function");
        _;
    }

    modifier onlyActiveUser() {
        require(users[msg.sender].active, "Access denied: User is inactive or not registered");
        _;
    }

    // 1. Εγγραφή χρήστη από τον Admin (καλύπτει και την καταχώρηση φορέα έκδοσης)
    function registerUser(address _userAddress, string memory _name, Role _role) public onlyAdmin {
        require(_userAddress != address(0), "Invalid address");
        require(users[_userAddress].role == Role.None, "User is already registered");

        users[_userAddress] = User({
            userAddress: _userAddress,
            name: _name,
            role: _role,
            active: true
        });

        emit UserRegistered(_userAddress, _name, _role);

        // Αν ο ρόλος είναι Issuer, εκπέμπουμε και το ειδικό event IssuerRegistered
        if (_role == Role.Issuer) {
            emit IssuerRegistered(_userAddress, _name);
        }
    }

    // 2. Έκδοση Νέου Πιστοποιητικού από Issuer
    function issueCertificate(
        string memory _certificateType, 
        address _holder, 
        bytes32 _fileHash, 
        uint256 _expiryDate
    ) public onlyIssuer {
        require(_holder != address(0), "Invalid holder address");
        require(_expiryDate > block.timestamp, "Expiry date must be in the future");

        certificateCounter++;
        
        certificates[certificateCounter] = Certificate({
            certificateId: certificateCounter,
            certificateType: _certificateType,
            issuer: msg.sender,
            holder: _holder,
            fileHash: _fileHash,
            issueDate: block.timestamp,
            expiryDate: _expiryDate,
            status: CertificateStatus.Active,
            revoked: false,
            revocationReason: ""
        });

        emit CertificateIssued(certificateCounter, _holder, msg.sender, _fileHash);
    }

    // 3. Ανάκληση Πιστοποιητικού από Revocation Officer
    function revokeCertificate(uint256 _certificateId, string memory _reason) public onlyRevocationOfficer {
        require(_certificateId > 0 && _certificateId <= certificateCounter, "Certificate does not exist");
        Certificate storage cert = certificates[_certificateId];
        require(!cert.revoked, "Certificate is already revoked");

        cert.revoked = true;
        cert.status = CertificateStatus.Revoked;
        cert.revocationReason = _reason;

        emit CertificateRevoked(_certificateId, _reason);
    }

    // 4. Επαλήθευση βάσει fileHash
    function verifyByHash(bytes32 _fileHash) public onlyActiveUser returns (bool isValid, address holder, address issuer, uint256 expiryDate, CertificateStatus status) {
        for (uint256 i = 1; i <= certificateCounter; i++) {
            if (certificates[i].fileHash == _fileHash) {
                Certificate storage cert = certificates[i];
                
                // Έλεγχος αν έχει λήξει
                if (cert.status == CertificateStatus.Active && cert.expiryDate <= block.timestamp) {
                    cert.status = CertificateStatus.Expired;
                    emit CertificateExpired(i);
                }

                bool valid = (!cert.revoked && cert.status == CertificateStatus.Active);
                emit CertificateVerified(i, msg.sender);
                
                return (valid, cert.holder, cert.issuer, cert.expiryDate, cert.status);
            }
        }
        revert("Certificate not found for the given hash");
    }

    // 5. Επαλήθευση βάσει certificateId
    function verifyById(uint256 _certificateId) public onlyActiveUser returns (bool isValid, address holder, address issuer, uint256 expiryDate, CertificateStatus status) {
        require(_certificateId > 0 && _certificateId <= certificateCounter, "Certificate does not exist");
        Certificate storage cert = certificates[_certificateId];

        // Έλεγχος αν έχει λήξει
        if (cert.status == CertificateStatus.Active && cert.expiryDate <= block.timestamp) {
            cert.status = CertificateStatus.Expired;
            emit CertificateExpired(_certificateId);
        }

        bool valid = (!cert.revoked && cert.status == CertificateStatus.Active);
        emit CertificateVerified(_certificateId, msg.sender);

        return (valid, cert.holder, cert.issuer, cert.expiryDate, cert.status);
    }

    // 6. Προβολή IDs πιστοποιητικών ενός κατόχου
    function getCertificatesByHolder(address _holder) public view onlyActiveUser returns (uint256[] memory) {
        uint256 count = 0;
        for (uint256 i = 1; i <= certificateCounter; i++) {
            if (certificates[i].holder == _holder) {
                count++;
            }
        }

        uint256[] memory holderCerts = new uint256[](count);
        uint256 currentIndex = 0;
        for (uint256 i = 1; i <= certificateCounter; i++) {
            if (certificates[i].holder == _holder) {
                holderCerts[currentIndex] = i;
                currentIndex++;
            }
        }
        return holderCerts;
    }

    // 7b. NEW: Πλήρης πρόσβαση Ελεγκτή/Ρυθμιστικής Αρχής - λίστα ΟΛΩΝ των certificate IDs
    // (χωρίς αυτή τη function, ο ρόλος Auditor δεν είχε καμία δική του λειτουργία -
    //  το onlyAuditor modifier υπήρχε αλλά δεν χρησιμοποιούνταν πουθενά)
    function getAllCertificateIds() public view onlyAuditor returns (uint256[] memory) {
        uint256[] memory allIds = new uint256[](certificateCounter);
        for (uint256 i = 1; i <= certificateCounter; i++) {
            allIds[i - 1] = i;
        }
        return allIds;
    }

    // 7c. NEW: Βοηθητική συνάρτηση ώστε το UI να μπορεί να δείξει τον ρόλο
    // του συνδεδεμένου χρήστη χωρίς extra logic στο frontend
    function getMyRole() public view returns (Role) {
        return users[msg.sender].role;
    }

    // 7. Προβολή όλων των δεδομένων πιστοποιητικού ανάλογα με τα δικαιώματα πρόσβασης
    function getCertificateDetails(uint256 _certificateId) public view onlyActiveUser returns (Certificate memory) {
        require(_certificateId > 0 && _certificateId <= certificateCounter, "Certificate does not exist");
        
        Certificate memory cert = certificates[_certificateId];
        
        bool isHolder = (msg.sender == cert.holder);
        bool isIssuer = (msg.sender == cert.issuer);
        bool hasPrivilegedRole = (
            users[msg.sender].role == Role.Admin || 
            users[msg.sender].role == Role.Auditor || 
            users[msg.sender].role == Role.Verifier
        );

        require(isHolder || isIssuer || hasPrivilegedRole, "Access denied: You do not have permission to view full details");

        return cert;
    }
}