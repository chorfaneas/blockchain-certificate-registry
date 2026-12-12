# Σύστημα Έκδοσης, Επαλήθευσης & Ανάκλησης Ψηφιακών Πιστοποιητικών (Blockchain)

Σύστημα διαχείρισης ψηφιακών πιστοποιητικών βασισμένο σε Smart Contract (Solidity) και web
front-end (Web3.js + MetaMask), όπως ζητά η εκφώνηση της εργασίας.

## 1. Εργαλεία που χρησιμοποιήθηκαν
- **Solidity ^0.8.0** για το Smart Contract
- **Remix IDE** (remix.ethereum.org) για compile & deploy
- **Ganache** (Truffle Suite) ως τοπικό blockchain δίκτυο δοκιμών
- **MetaMask** ως wallet / υπογραφή συναλλαγών
- **Web3.js v1.8.2** στο front-end
- **HTML/CSS/JavaScript** (χωρίς framework) για το UI
- **Solhint** για static security/style analysis του συμβολαίου

## 2. Βήματα εγκατάστασης
Ακολούθησε πιστά το αρχείο `Οδηγίες_χρήσης.docx` που συνοδεύει την εργασία. Συνοπτικά:
1. Εγκατάσταση Ganache → Quickstart → 10 δοκιμαστικοί λογαριασμοί με 100 ETH έκαστος.
2. Εγκατάσταση MetaMask extension, δημιουργία wallet.
3. Προσθήκη custom network "Ganache Local" στο MetaMask (RPC: `http://127.0.0.1:7545`, Chain ID: `1337`).
4. Import των 3 πρώτων λογαριασμών Ganache στο MetaMask μέσω Private Key (θα παίξουν τους ρόλους Admin / Issuer / Holder κ.λπ.).
5. Στο Remix: επικόλληση του `CertificateSystem.sol`, compile με compiler 0.8.x, deploy με Environment = "Injected Provider - MetaMask" (ο 1ος λογαριασμός γίνεται αυτόματα Admin μέσω του constructor).
6. Αντιγραφή της deployed διεύθυνσης στη μεταβλητή `contractAddress` στο `app.js`.
7. Άνοιγμα του `index.html` με Live Server.

## 3. Βασικές συναρτήσεις του συστήματος
| Συνάρτηση | Ρόλος πρόσβασης | Περιγραφή |
|---|---|---|
| `registerUser(address, name, role)` | Admin | Εγγραφή νέου χρήστη/φορέα με συγκεκριμένο ρόλο |
| `issueCertificate(type, holder, fileHash, expiryDate)` | Issuer | Έκδοση νέου πιστοποιητικού |
| `revokeCertificate(certificateId, reason)` | RevocationOfficer | Ανάκληση πιστοποιητικού με αιτιολογία |
| `verifyById(certificateId)` | Οποιοσδήποτε ενεργός χρήστης | Επαλήθευση εγκυρότητας βάσει ID |
| `verifyByHash(fileHash)` | Οποιοσδήποτε ενεργός χρήστης | Επαλήθευση εγκυρότητας βάσει hash αρχείου |
| `getCertificatesByHolder(holder)` | Οποιοσδήποτε ενεργός χρήστης | Λίστα IDs πιστοποιητικών ενός κατόχου |
| `getCertificateDetails(certificateId)` | Holder / Issuer / Admin / Auditor / Verifier | Πλήρη στοιχεία πιστοποιητικού |
| `getAllCertificateIds()` | Auditor | Πλήρης λίστα όλων των πιστοποιητικών (εποπτεία) |
| `getMyRole()` | Οποιοσδήποτε | Επιστρέφει τον ρόλο του συνδεδεμένου λογαριασμού |

## 4. Ρόλοι χρηστών (enum `Role`)
0. **None** – χωρίς δικαιώματα
1. **Admin** – εγγραφή χρηστών, ανάθεση ρόλων
2. **Issuer** – έκδοση πιστοποιητικών
3. **Holder** – κάτοχος, βλέπει τα δικά του πιστοποιητικά
4. **Verifier** – επαλήθευση εγκυρότητας πιστοποιητικών
5. **RevocationOfficer** – ανάκληση πιστοποιητικών
6. **Auditor** – πλήρης πρόσβαση εποπτείας/ελέγχου

## 5. Δοκιμαστικά δεδομένα
Δες `usage_scenarios_and_audit.md` για τα 2 πλήρη end-to-end σενάρια και οδηγίες για να
καταχωρήσεις τα ≥10 δοκιμαστικά πιστοποιητικά μέσω Remix ή του UI.

## 6. Έλεγχος ασφάλειας (security audit)
Ο πλήρης έλεγχος (εργαλείο, ευρήματα, διορθώσεις) βρίσκεται στο `usage_scenarios_and_audit.md`.
Συνοπτικά: εκτελέστηκε **Solhint** πάνω στο `CertificateSystem.sol`. Δεν βρέθηκαν κρίσιμα
ευρήματα reentrancy/overflow· εντοπίστηκαν ζητήματα gas-optimization, μήκους error strings,
και ένα αρχικά αχρησιμοποίητο `onlyAuditor` modifier (διορθώθηκε).

## 7. Πώς να τρέξεις τους ελέγχους ασφαλείας μόνος/η σου
```bash
npm install -g solhint
solhint CertificateSystem.sol

pip install slither-analyzer solc-select
solc-select install 0.8.20 && solc-select use 0.8.20
slither CertificateSystem.sol
```
