exports.Error = (req, res, next) => {
  res.status(404).render('404', {
    PageTitle: '404 - Page Not Found',
    currentPage: '404',
    isLoggedIn: Boolean(req.session && req.session.isLoggedIn),
    user: (req.session && req.session.user) ? req.session.user : null
  });
};
