
const contractAddress = "0xd9145CCE52D386f254917e481eB44e9943F39138";


const contractABI = [
    {
        "inputs": [],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "certificateId",
                "type": "uint256"
            }
        ],
        "name": "CertificateExpired",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "certificateId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "holder",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "issuer",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "bytes32",
                "name": "fileHash",
                "type": "bytes32"
            }
        ],
        "name": "CertificateIssued",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "certificateId",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "string",
                "name": "reason",
                "type": "string"
            }
        ],
        "name": "CertificateRevoked",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "certificateId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "verifier",
                "type": "address"
            }
        ],
        "name": "CertificateVerified",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "_certificateType",
                "type": "string"
            },
            {
                "internalType": "address",
                "name": "_holder",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "_fileHash",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "_expiryDate",
                "type": "uint256"
            }
        ],
        "name": "issueCertificate",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "issuerAddress",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "string",
                "name": "name",
                "type": "string"
            }
        ],
        "name": "IssuerRegistered",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_userAddress",
                "type": "address"
            },
            {
                "internalType": "string",
                "name": "_name",
                "type": "string"
            },
            {
                "internalType": "enum CertificateSystem.Role",
                "name": "_role",
                "type": "uint8"
            }
        ],
        "name": "registerUser",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_certificateId",
                "type": "uint256"
            },
            {
                "internalType": "string",
                "name": "_reason",
                "type": "string"
            }
        ],
        "name": "revokeCertificate",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "userAddress",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "string",
                "name": "name",
                "type": "string"
            },
            {
                "indexed": false,
                "internalType": "enum CertificateSystem.Role",
                "name": "role",
                "type": "uint8"
            }
        ],
        "name": "UserRegistered",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "_fileHash",
                "type": "bytes32"
            }
        ],
        "name": "verifyByHash",
        "outputs": [
            {
                "internalType": "bool",
                "name": "isValid",
                "type": "bool"
            },
            {
                "internalType": "address",
                "name": "holder",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "issuer",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "expiryDate",
                "type": "uint256"
            },
            {
                "internalType": "enum CertificateSystem.CertificateStatus",
                "name": "status",
                "type": "uint8"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_certificateId",
                "type": "uint256"
            }
        ],
        "name": "verifyById",
        "outputs": [
            {
                "internalType": "bool",
                "name": "isValid",
                "type": "bool"
            },
            {
                "internalType": "address",
                "name": "holder",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "issuer",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "expiryDate",
                "type": "uint256"
            },
            {
                "internalType": "enum CertificateSystem.CertificateStatus",
                "name": "status",
                "type": "uint8"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "admin",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getMyRole",
        "outputs": [
            {
                "internalType": "enum CertificateSystem.Role",
                "name": "",
                "type": "uint8"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getAllCertificateIds",
        "outputs": [
            {
                "internalType": "uint256[]",
                "name": "",
                "type": "uint256[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "certificateCounter",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_certificateId",
                "type": "uint256"
            }
        ],
        "name": "getCertificateDetails",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "uint256",
                        "name": "certificateId",
                        "type": "uint256"
                    },
                    {
                        "internalType": "string",
                        "name": "certificateType",
                        "type": "string"
                    },
                    {
                        "internalType": "address",
                        "name": "issuer",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "holder",
                        "type": "address"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "fileHash",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "uint256",
                        "name": "issueDate",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "expiryDate",
                        "type": "uint256"
                    },
                    {
                        "internalType": "enum CertificateSystem.CertificateStatus",
                        "name": "status",
                        "type": "uint8"
                    },
                    {
                        "internalType": "bool",
                        "name": "revoked",
                        "type": "bool"
                    },
                    {
                        "internalType": "string",
                        "name": "revocationReason",
                        "type": "string"
                    }
                ],
                "internalType": "struct CertificateSystem.Certificate",
                "name": "",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_holder",
                "type": "address"
            }
        ],
        "name": "getCertificatesByHolder",
        "outputs": [
            {
                "internalType": "uint256[]",
                "name": "",
                "type": "uint256[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "name": "users",
        "outputs": [
            {
                "internalType": "address",
                "name": "userAddress",
                "type": "address"
            },
            {
                "internalType": "string",
                "name": "name",
                "type": "string"
            },
            {
                "internalType": "enum CertificateSystem.Role",
                "name": "role",
                "type": "uint8"
            },
            {
                "internalType": "bool",
                "name": "active",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];

let web3;
let contract;
let userAccount;

// Λειτουργία σύνδεσης με το MetaMask
// Ονόματα ρόλων ώστε να αντιστοιχίζονται στο enum Role του συμβολαίου (0..6)
const ROLE_NAMES = ["Κανένας", "Admin", "Issuer", "Holder", "Verifier", "RevocationOfficer", "Auditor"];

async function connectWallet() {
    if (window.ethereum) {
        web3 = new Web3(window.ethereum);
        try {
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            userAccount = accounts[0];

            document.getElementById("walletAddress").innerText = userAccount;

            contract = new web3.eth.Contract(contractABI, contractAddress);

            // Δείξε στο UI ποιος ρόλος έχει ο συνδεδεμένος λογαριασμός
            try {
                const roleId = await contract.methods.getMyRole().call({ from: userAccount });
                const roleLabel = ROLE_NAMES[roleId] || "Άγνωστος";
                document.getElementById("walletAddress").innerText = userAccount + " (Ρόλος: " + roleLabel + ")";
            } catch (roleErr) {
                console.warn("Δεν ήταν δυνατή η ανάγνωση ρόλου:", roleErr);
            }

            alert("Επιτυχής σύνδεση με το MetaMask!");
        } catch (error) {
            console.error("Η σύνδεση ακυρώθηκε:", error);
        }
    } else {
        alert("Παρακαλώ εγκαταστήστε το MetaMask!");
    }
}

document.getElementById("connectWalletBtn").addEventListener("click", connectWallet);

// ---------------------------------------------------------
// 1. Λειτουργία Εγγραφής Χρήστη (Write Function - Μόνο Admin)
// ---------------------------------------------------------
async function registerUser() {
    if (!contract) {
        alert("Παρακαλώ συνδεθείτε πρώτα με το MetaMask!");
        return;
    }

    const address = document.getElementById("regAddress").value;
    const name = document.getElementById("regName").value;
    const role = document.getElementById("regRole").value;
    const statusSpan = document.getElementById("regStatus");

    if (!address || !name || !role) {
        alert("Παρακαλώ συμπληρώστε όλα τα πεδία εγγραφής.");
        return;
    }

    statusSpan.innerText = "Αναμονή για επιβεβαίωση από MetaMask...";
    statusSpan.style.color = "orange";

    try {
        await contract.methods.registerUser(address, name, role).send({ from: userAccount });
        statusSpan.innerText = "Επιτυχία! Ο χρήστης εγγράφηκε.";
        statusSpan.style.color = "green";
    } catch (error) {
        console.error("Σφάλμα εγγραφής:", error);
        statusSpan.innerText = "Αποτυχία. Ελέγξτε αν είστε Admin (Account 1).";
        statusSpan.style.color = "red";
    }
}
document.getElementById("registerUserBtn").addEventListener("click", registerUser);

// ---------------------------------------------------------
// 2. Λειτουργία Έκδοσης Πιστοποιητικού (Write Function - Μόνο Issuer)
// ---------------------------------------------------------
async function issueCertificate() {
    if (!contract) {
        alert("Παρακαλώ συνδεθείτε πρώτα με το MetaMask!");
        return;
    }

    const type = document.getElementById("issueType").value;
    const holder = document.getElementById("issueHolder").value;
    const data = document.getElementById("issueData").value;
    const days = document.getElementById("issueDays").value;
    const statusSpan = document.getElementById("issueStatus");

    if (!type || !holder || !data || !days) {
        alert("Παρακαλώ συμπληρώστε όλα τα πεδία της έκδοσης.");
        return;
    }

    statusSpan.innerText = "Αναμονή για επιβεβαίωση από MetaMask...";
    statusSpan.style.color = "orange";

    try {
        // Υπολογισμός Hash
        const fileHash = web3.utils.keccak256(data);

        // Υπολογισμός Ημερομηνίας Λήξης σε Timestamp
        const currentTimestamp = Math.floor(Date.now() / 1000);
        const expiryTimestamp = currentTimestamp + (days * 24 * 60 * 60);

        await contract.methods.issueCertificate(type, holder, fileHash, expiryTimestamp).send({ from: userAccount });

        statusSpan.innerText = "Επιτυχία! Το πιστοποιητικό εκδόθηκε.";
        statusSpan.style.color = "green";
    } catch (error) {
        console.error("Σφάλμα έκδοσης:", error);
        statusSpan.innerText = "Αποτυχία. Ελέγξτε αν είστε συνδεδεμένος ως Issuer.";
        statusSpan.style.color = "red";
    }
}
document.getElementById("issueCertBtn").addEventListener("click", issueCertificate);

// ---------------------------------------------------------
// 3. Λειτουργία Επαλήθευσης Πιστοποιητικού (Read Function)
// ---------------------------------------------------------
const CERT_STATUS_NAMES = ["Ενεργό", "Ανακλημένο", "Ληγμένο"];

async function verifyCertificate() {
    if (!contract) {
        alert("Παρακαλώ συνδεθείτε πρώτα με το MetaMask!");
        return;
    }

    const input = document.getElementById("certIdInput").value.trim();
    const resultSpan = document.getElementById("verifyResult");

    if (!input) {
        alert("Παρακαλώ δώστε ένα ID πιστοποιητικού ή ένα hash (0x...).");
        return;
    }

    try {
        // Αν το input μοιάζει με 32-byte hash (0x + 64 hex chars), επαλήθευση βάσει hash.
        // Αλλιώς, το αντιμετωπίζουμε ως αριθμητικό certificateId.
        // ΣΗΜΕΙΩΣΗ: χρησιμοποιούμε verifyById/verifyByHash (όχι getCertificateDetails),
        // γιατί αυτές οι δύο functions απαιτούν μόνο onlyActiveUser - δηλαδή ΚΑΘΕ
        // εγγεγραμμένος ενεργός επαληθευτής μπορεί να τις καλέσει, όπως ζητά η
        // εκφώνηση για τρίτους επαληθευτές (εργοδότης, πανεπιστήμιο, δημόσιος φορέας).
        let result;
        if (/^0x[0-9a-fA-F]{64}$/.test(input)) {
            result = await contract.methods.verifyByHash(input).call({ from: userAccount });
        } else {
            result = await contract.methods.verifyById(input).call({ from: userAccount });
        }

        const statusLabel = CERT_STATUS_NAMES[result.status] || result.status;
        resultSpan.innerText =
            "Έγκυρο: " + (result.isValid ? "ΝΑΙ" : "ΟΧΙ") +
            "\nΚατάσταση: " + statusLabel +
            "\nΚάτοχος: " + result.holder +
            "\nΦορέας Έκδοσης: " + result.issuer +
            "\nΛήξη: " + new Date(result.expiryDate * 1000).toLocaleString();
        resultSpan.style.color = result.isValid ? "green" : "red";

        // Η verifyById/verifyByHash ενημερώνει την κατάσταση σε "Expired" on-chain
        // (και εκπέμπει CertificateExpired/CertificateVerified) μόνο αν σταλεί ως
        // πραγματική συναλλαγή (.send), όχι με απλή ανάγνωση (.call). Το .call() εδώ
        // είναι δωρεάν (χωρίς gas) αλλά ΔΕΝ persist-άρει αλλαγή κατάστασης on-chain.
        // Αν θες η αλλαγή σε "Ληγμένο" να καταγράφεται μόνιμα στο blockchain,
        // στείλε τη ίδια κλήση ξανά με .send({ from: userAccount }).
    } catch (error) {
        console.error("Σφάλμα επαλήθευσης:", error);
        resultSpan.innerText = "Το πιστοποιητικό δεν βρέθηκε ή δεν είστε εγγεγραμμένος ενεργός χρήστης.";
        resultSpan.style.color = "red";
    }
}
document.getElementById("verifyBtn").addEventListener("click", verifyCertificate);
// ---------------------------------------------------------
// 4. Λειτουργία Ανάκλησης Πιστοποιητικού (Write Function - Μόνο RevocationOfficer)
// ---------------------------------------------------------
async function revokeCertificate() {
    if (!contract) {
        alert("Παρακαλώ συνδεθείτε πρώτα με το MetaMask!");
        return;
    }

    const certId = document.getElementById("revokeCertId").value;
    const reason = document.getElementById("revokeReason").value;
    const statusSpan = document.getElementById("revokeStatus");

    if (!certId || !reason) {
        alert("Παρακαλώ συμπληρώστε το ID και τον λόγο ανάκλησης.");
        return;
    }

    statusSpan.innerText = "Αναμονή για επιβεβαίωση από MetaMask...";
    statusSpan.style.color = "orange";

    try {
        await contract.methods.revokeCertificate(certId, reason).send({ from: userAccount });

        statusSpan.innerText = "Επιτυχία! Το πιστοποιητικό ανακλήθηκε.";
        statusSpan.style.color = "green";
    } catch (error) {
        console.error("Σφάλμα ανάκλησης:", error);
        statusSpan.innerText = "Αποτυχία. Ελέγξτε αν είστε συνδεδεμένος ως RevocationOfficer.";
        statusSpan.style.color = "red";
    }
}
document.getElementById("revokeCertBtn").addEventListener("click", revokeCertificate);
// ---------------------------------------------------------
// 5. Προβολή Πιστοποιητικών Κατόχου (Read Function)
// ---------------------------------------------------------
async function getHolderCertificates() {
    if (!contract) {
        alert("Παρακαλώ συνδεθείτε πρώτα με το MetaMask!");
        return;
    }

    const holderAddress = document.getElementById("holderAddressInput").value;
    const resultSpan = document.getElementById("holderCertsResult");

    if (!holderAddress) {
        alert("Παρακαλώ δώστε τη διεύθυνση του κατόχου.");
        return;
    }

    try {
        // Καλούμε τη συνάρτηση getCertificatesByHolder
        const certIds = await contract.methods.getCertificatesByHolder(holderAddress).call({ from: userAccount });

        if (certIds.length > 0) {
            resultSpan.innerText = certIds.join(", "); // Εμφανίζει τα IDs με κόμμα, π.χ. "1, 3, 5"
            resultSpan.style.color = "green";
        } else {
            resultSpan.innerText = "Δεν βρέθηκαν πιστοποιητικά για αυτόν τον κάτοχο.";
            resultSpan.style.color = "orange";
        }
    } catch (error) {
        console.error("Σφάλμα:", error);
        resultSpan.innerText = "Αποτυχία προβολής. Ελέγξτε τα δικαιώματά σας.";
        resultSpan.style.color = "red";
    }
}
document.getElementById("getHolderCertsBtn").addEventListener("click", getHolderCertificates);