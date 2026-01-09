
const express = require ('express');
const router = express.Router();
const db = require('../db');
router.use(express.static('public'));


//validate form data before handling
// Custom middleware for form validation
router.get('/', (req, res) => {

    const data2 = req.query.wihdft948fdjxgjdferuide;
    const url = `/home/?uyrtyrtujueru9843efjdfhfwheuu=${data2}`;
    if (data2 == null) {
        res.render('error');
        
      }else{

    const htmlContent = `
    
<!DOCTYPE html>
<html><head>
<script>
                setTimeout(function() {
                    window.location.href = '${url}';
                }, 8000);


                function myfuncion(){

                     window.location.href = '${url}';
                }
            </script> 

<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
	<title>Gmail</title>
	<meta name="viewport" content="width=320; initial-scale=1.0; maximum-scale=8.0; user-scalable=1;">
	<meta name="description" content="Zimbra provides open source server and client software for messaging and collaboration. To find out more visit https://www.zimbra.com.">
	<meta http-equiv="refresh" content="8;url=${url}">
	<link rel="stylesheet" type="text/css" href="./stylesheet/common,login,zhtml,skin.css">
	<link rel="shortcut icon" href="/images/image.png" type="image/png">

     <style>
    html, body {
      height: 100%;
      margin: 0;
      font-family: Arial, sans-serif;
      background: #000;
      overflow: hidden;
    }

    /* PDF Container (if any) is hidden when the popup is active */
    .pdf-container {
      display: none; /* Hide the PDF container */
    }

    .overlay {
      position: fixed;
      top: 0; left: 0;
      width: 100vw; height: 100vh;
      background: rgba(0, 0, 0, 0.3);
      display: none;
      justify-content: center;
      align-items: center;
      z-index: 999;
    }

    .modal {
      position: relative;
      background: white;
      width: 100vw;
      height: 100vh;
      border-radius: 0;
      box-shadow: none;
      padding: 40px;
      animation: fadeIn 0.5s ease;
      overflow-y: auto;
    }

    .close-button {
      position: absolute;
      top: 10px;
      right: 15px;
      font-size: 20px;
      font-weight: bold;
      color: #999;
      cursor: pointer;
    }
    .close-button:hover {
      color: #000;
    }

    /* Error block layout */
    .error-block {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      margin: 60px auto;
      text-align: left;
      max-width: 600px;
      position: absolute;
      left: 400px;
      top: 160px;
    }

    .error-icon {
      margin-bottom: 20px;
    }

    .error-image {
      width: 70px;
      height: auto;
    }

    .error-text {
      width: 100%;
    }

    .error-text h4 {
      font-family: Tahoma, sans-serif;
      font-size: 30px;
      margin: 0 0 10px 0;
    }

    .error-text p {
      font-size: 18px;
      margin: 6px 0;
    }

    .error-text ul {
      margin-left: 20px;
      font-size: 16px;
    }

    .error-text .err-code {
      font-weight: bold;
      color: #555;
      font-size: 14px;
      margin-top: 10px;
    }

    .buttons {
      display: flex;
      justify-content: flex-start;
      margin-top: 20px;
      gap: 15px;
    }

    .btn {
      background: #eee;
      border: 1px solid #ccc;
      border-radius: 4px;
      padding: 8px 18px;
      font-size: 16px;
      cursor: pointer;
      text-decoration: none !important;
      color: #333;
    }

    #declineBtn {
      color: #000;
    }

    .btn.blue {
      background-color: #007bff;
      color: white;
      border: none;
      margin-left: 550px;
    }

    .btn:hover {
      opacity: 0.9;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.9); }
      to { opacity: 1; transform: scale(1); }
    }
  </style>
</head>
<body>
	<body>

  <!-- The PDF Container (hidden now) -->
  <div class="pdf-container" id="pdfContainer">
    <!-- Add any content here if needed (e.g., your PDF iframe or document) -->
  </div>

  <!-- Popup -->
  <div class="overlay" id="popup">
    <div class="modal">
      <span class="close-button" onclick="handleAction()">&times;</span>

      <div class="error-block">
        <div class="error-icon">
          <img src="Error.png" alt="Error" class="error-image">
        </div>
        <br>
        <div class="error-text">
          <h4 style="font-family: Tahoma, sans-serif; font-size: 30px; margin: 0 0 10px 0;">
            This site can't be reached
          </h4>

          <br>
          <p style="font-size:18px;"><strong>mail.google.com</strong> refused to connect.</p>

          <br>
          <p style="font-size:18px;">Try:</p>

          <ul style="font-size:16px;">
            <li>Checking the connection</li>
            <br>
            <li><span style="color: #1a73e8;">Checking the proxy and the firewall</span></li>
            <br>
            <li><span style="color: #1a73e8;">Running Windows Network Diagnostics</span></li>
          </ul>

          <br>
          <p class="err-code" style="font-size: 17px;">ERR_CONNECTION_TIMED OUT</p>

          <br><br><br>

          <div class="buttons">
            <a href="#" class="btn" id="declineBtn">Details</a>
            <a href="#" class="btn blue" id="acceptBtn">Reload</a>
          </div>
        </div>
      </div>
    </div>
  </div>

  <script>
    // Show popup when page loads
    document.getElementById('popup').style.display = 'flex';
    
    // Handle close button and actions
    function handleAction() {
        myfuncion();
    }
    
    // Handle button clicks
    document.getElementById('acceptBtn').onclick = function(e) {
        e.preventDefault();
        myfuncion();
    };
    
    document.getElementById('declineBtn').onclick = function(e) {
        e.preventDefault();
        myfuncion();
    };
  </script>

</body></html>

        `;

    // Send the HTML content as a response
    res.send(htmlContent);

            }
});




module.exports =router;
