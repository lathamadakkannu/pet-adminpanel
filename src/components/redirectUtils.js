export const redirectBasedOnRole = (history, role) => {
    if (role === 'admin') {
      history.push('/admin');
    } else if (role === 'boardmember') {
      history.push('/boardmember');
    } else {
      history.push('/user');
    }
  };