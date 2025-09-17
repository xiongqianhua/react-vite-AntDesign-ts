
import { Route } from 'react-router-dom';
import { items } from './menusList';
import RootLayout from "../layouts/RootLayout";

const renderRoutes = (routes: any[]) =>
  routes.map((r) => {
    if (r.children) {
      return r.children.map((child: any) => (
        <Route key={child.key} path={child.href} element={<child.component />} />
      ));
    }
    return <Route key={r.key} path={r.href} element={<r.component />} />;
  });

  const AppRoutes = (
    <Route path="/" element={<RootLayout />}>
      {renderRoutes(items)}
    </Route>
  );
export default AppRoutes;
