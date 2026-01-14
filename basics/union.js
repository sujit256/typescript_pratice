// creating functions
function sendNotification(notification) {
    if (notification.type === "email") {
        return "Email sent to ".concat(notification.recipient);
    }
    else if (notification.type === 'sms') {
        return "sms sent to ".concat(notification.phoneNumber, " with this message:").concat(notification.message);
    }
    else if (notification.type === 'push') {
        return "deviceId:".concat(notification.deviceId, " , Title:").concat(notification.title);
    }
    else {
        return 'no notification';
    }
}
console.log(sendNotification({
    type: 'email',
    recipient: 'Sujit',
    subject: 'this is great',
    body: 'this is great email'
}));
