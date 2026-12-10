import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import { Routes,Route } from 'react-router-dom';
import { Home } from './Home';

test('should display Spectrum Guard title', () => {
    render(
        <MemoryRouter>
            <Home />
        </MemoryRouter>
    );

    const title = screen.getByText('Spectrum Guard');

    expect(title).toBeInTheDocument();
});

test('should display the menu',()=> {
    render(
        <MemoryRouter>
            <Home/>
        </MemoryRouter>
    );
    const menu = document.querySelector('.menu');
    expect(menu).toBeInTheDocument();
});

test('should navigate to login when clicking logout', () => {

    render(
        <MemoryRouter initialEntries={['/home']}>
            <Routes>
                <Route path="/home" element={<Home />} />
                <Route path="/" element={<h1>Login Page</h1>} />
            </Routes>
        </MemoryRouter>
    );

    const logoutLink = screen.getByRole('link', {
        name: /log out/i
    });

    act(() =>{
        userEvent.click(logoutLink);
    }

    );

    expect(screen.getByText('Login Page')).toBeInTheDocument();

});

