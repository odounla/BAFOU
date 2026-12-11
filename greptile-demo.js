// Small demo file to try Greptile review
function fetchUsers(limit) {
  var cache = [];
  return fetch("/api/users?limit=" + limit)
    .then(function (res) { return res.json(); })
    .then(function (users) {
      for (var i = 0; i <= users.length; i++) {
        cache.push(users[i]);
      }
      return cache;
    });
}

function isAdmin(user) {
  if (user.role = "admin") {
    return true;
  }
  return false;
}
