
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CertiChain {

    // Alamat admin yang melakukan deployment
    address public owner;

    // Struktur data sertifikat
    struct Certificate {
        uint256 id;
        string recipientName;
        string certificateName;
        string issueDate;
        string ipfsCID;
        address issuer;
        bool exists;
        bool revoked;
    }

    // Penyimpanan data sertifikat
    mapping(uint256 => Certificate) public certificates;

    // Daftar ID sertifikat
    uint256[] public certificateIds;

    // ID sertifikat berikutnya
    uint256 public nextCertificateId = 1;

    // Event blockchain
    event CertificateRegistered(
        uint256 indexed id,
        string recipientName,
        address indexed issuer
    );

    event CertificateRevoked(
        uint256 indexed id,
        address indexed revokedBy
    );

    // Modifier untuk membatasi akses admin
    modifier onlyOwner() {
        require(msg.sender == owner, "Only admin can access");
        _;
    }

    // Constructor dijalankan saat deployment
    constructor() {
        owner = msg.sender;
    }

    // Mendaftarkan sertifikat baru
    function registerCertificate(
        string memory _recipientName,
        string memory _certificateName,
        string memory _issueDate,
        string memory _ipfsCID
    ) public onlyOwner returns (uint256) {

        require(bytes(_recipientName).length > 0, "Name required");
        require(bytes(_certificateName).length > 0, "Certificate required");
        require(bytes(_issueDate).length > 0, "Date required");
        require(bytes(_ipfsCID).length > 0, "IPFS CID required");

        uint256 newId = nextCertificateId;

        // Effects: memperbarui state sebelum proses lanjutan
        certificates[newId] = Certificate({
            id: newId,
            recipientName: _recipientName,
            certificateName: _certificateName,
            issueDate: _issueDate,
            ipfsCID: _ipfsCID,
            issuer: msg.sender,
            exists: true,
            revoked: false
        });

        certificateIds.push(newId);
        nextCertificateId++;

        emit CertificateRegistered(
            newId,
            _recipientName,
            msg.sender
        );

        return newId;
    }

    // Memverifikasi status sertifikat
    function verifyCertificate(uint256 _id)
        public
        view
        returns (bool)
    {
        Certificate memory cert = certificates[_id];

        return cert.exists && !cert.revoked;
    }

    // Mengambil detail sertifikat
    function getCertificate(uint256 _id)
        public
        view
        returns (
            uint256 id,
            string memory recipientName,
            string memory certificateName,
            string memory issueDate,
            string memory ipfsCID,
            address issuer,
            bool exists,
            bool revoked
        )
    {
        Certificate memory cert = certificates[_id];

        require(cert.exists, "Certificate not found");

        return (
            cert.id,
            cert.recipientName,
            cert.certificateName,
            cert.issueDate,
            cert.ipfsCID,
            cert.issuer,
            cert.exists,
            cert.revoked
        );
    }

    // Mencabut sertifikat jika tidak valid
    function revokeCertificate(uint256 _id)
        public
        onlyOwner
    {
        require(certificates[_id].exists, "Certificate not found");
        require(!certificates[_id].revoked, "Already revoked");

        certificates[_id].revoked = true;

        emit CertificateRevoked(_id, msg.sender);
    }

    // Menghitung jumlah sertifikat
    function getTotalCertificates()
        public
        view
        returns (uint256)
    {
        return certificateIds.length;
    }
}
