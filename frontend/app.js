
const CONTRACT_ADDRESS = "0xcadedbb00517a0a34d2e38af08b2c5ee391cd0b8";

const ABI = [
    "function registerCertificate(string _recipientName, string _certificateName, string _issueDate, string _ipfsCID) returns (uint256)",
    "function verifyCertificate(uint256 _id) view returns (bool)",
    "function getCertificate(uint256 _id) view returns (uint256 id, string recipientName, string certificateName, string issueDate, string ipfsCID, address issuer, bool exists, bool revoked)",
    "function getTotalCertificates() view returns (uint256)",
    "function owner() view returns (address)",
    "function revokeCertificate(uint256 _id)"
];

let provider;
let signer;
let contract;

const connectButton = document.getElementById("connectWallet");
const walletStatus = document.getElementById("walletStatus");
const walletAddress = document.getElementById("walletAddress");
const networkStatus = document.getElementById("networkStatus");

async function connectWallet() {
    if (!window.ethereum) {
        alert("MetaMask belum terpasang!");
        return;
    }

    try {
        provider = new ethers.BrowserProvider(window.ethereum);

        await provider.send("eth_requestAccounts", []);

        signer = await provider.getSigner();

        const address = await signer.getAddress();
        const network = await provider.getNetwork();

        walletAddress.textContent =
            address.slice(0, 6) + "..." + address.slice(-4);

        walletStatus.textContent = "Wallet berhasil terhubung";

        networkStatus.textContent =
            network.chainId === 11155111n
                ? "Sepolia"
                : "Chain ID: " + network.chainId;

        connectButton.textContent = "Wallet Connected";

        if (network.chainId !== 11155111n) {
            alert("Silakan pindah ke jaringan Sepolia!");
            return;
        }

        contract = new ethers.Contract(
            CONTRACT_ADDRESS,
            ABI,
            signer
        );

        await updateTotalCertificates();

        console.log("Contract berhasil terhubung!");

    } catch (error) {
        console.error(error);
        alert("Gagal menghubungkan wallet: " + error.message);
    }
}

async function updateTotalCertificates() {
    try {
        const total = await contract.getTotalCertificates();

        document.getElementById("totalCertificates").textContent =
            total.toString();

    } catch (error) {
        console.error("Gagal mengambil total sertifikat:", error);
    }
}

connectButton.addEventListener("click", connectWallet);


// REGISTER CERTIFICATE

document.getElementById("registerForm").addEventListener(
    "submit",
    async function(event) {
        event.preventDefault();

        if (!contract) {
            alert("Hubungkan MetaMask terlebih dahulu!");
            return;
        }

        try {
            const recipientName =
                document.getElementById("recipientName").value;

            const certificateName =
                document.getElementById("certificateName").value;

            const issueDate =
                document.getElementById("issueDate").value;

            const ipfsCID =
                document.getElementById("ipfsCID").value;

            const ownerAddress = await contract.owner();
            const currentAddress = await signer.getAddress();

            if (ownerAddress.toLowerCase() !== currentAddress.toLowerCase()) {
                alert("Wallet ini bukan pemilik kontrak (admin)!");
                return;
            }

            const transaction = await contract.registerCertificate(
                recipientName,
                certificateName,
                issueDate,
                ipfsCID
            );

            alert("Transaksi dikirim. Silakan tunggu konfirmasi blockchain.");

            await transaction.wait();

            alert("Sertifikat berhasil didaftarkan!");

            await updateTotalCertificates();

            document.getElementById("registerForm").reset();

        } catch (error) {
            console.error(error);
            alert("Gagal mendaftarkan sertifikat: " +
                (error.reason || error.shortMessage || error.message));
        }
    }
);


// VERIFY CERTIFICATE

document.getElementById("verifyForm").addEventListener(
    "submit",
    async function(event) {
        event.preventDefault();

        if (!contract) {
            alert("Hubungkan MetaMask terlebih dahulu!");
            return;
        }

        const resultElement =
            document.getElementById("verificationResult");

        try {
            const certificateId =
                document.getElementById("certificateId").value;

            const isValid = await contract.verifyCertificate(certificateId);

            if (!isValid) {
                resultElement.textContent =
                    "Sertifikat tidak valid atau sudah dicabut.";
                return;
            }

            const cert =
                await contract.getCertificate(certificateId);

            resultElement.textContent =
                "SERTIFIKAT VALID\n\n" +
                "ID: " + cert.id + "\n" +
                "Nama Penerima: " + cert.recipientName + "\n" +
                "Nama Sertifikat: " + cert.certificateName + "\n" +
                "Tanggal Terbit: " + cert.issueDate + "\n" +
                "IPFS CID: " + cert.ipfsCID + "\n" +
                "Penerbit: " + cert.issuer + "\n" +
                "Status: Aktif";

        } catch (error) {
            console.error(error);

            resultElement.textContent =
                "Sertifikat tidak ditemukan atau terjadi kesalahan.";
        }
    }
);


// DETECT WALLET CHANGES

if (window.ethereum) {
    window.ethereum.on("accountsChanged", () => {
        window.location.reload();
    });

    window.ethereum.on("chainChanged", () => {
        window.location.reload();
    });
}
